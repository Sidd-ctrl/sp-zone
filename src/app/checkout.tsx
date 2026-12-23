import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddressSummary } from '@/components/address/AddressCard';
import { AddressSheet } from '@/components/address/AddressSheet';
import { CartLineRow } from '@/components/cart/CartLineRow';
import { CouponRow } from '@/components/cart/CouponRow';
import { PriceSummary } from '@/components/cart/PriceSummary';
import { ChoiceList } from '@/components/orders/ChoiceList';
import { DemoUpiSheet } from '@/components/orders/DemoUpiSheet';
import { Button, EmptyState, Header, Icon, Text } from '@/components/ui';
import { findCoupon } from '@/data/coupons';
import { getProduct } from '@/data/products';
import { useCartLines } from '@/hooks/useCartLines';
import { useCart } from '@/store/cart';
import { useNotifications } from '@/store/notifications';
import { useOrders } from '@/store/orders';
import { useSettings } from '@/store/settings';
import { showToast } from '@/store/ui';
import { useSelectedAddress, useUser } from '@/store/user';
import { colors, gutter, radius } from '@/theme/tokens';
import type { DeliverySpeed, PaymentMethod, PriceLine } from '@/types';
import { formatDay, formatPrice } from '@/utils/format';
import { deliveryTime } from '@/utils/orders';
import { calculateTotals, EXPRESS_FEE, maxQuantity } from '@/utils/pricing';
import { validateProfile } from '@/utils/validate';

const PROCESSING_MS = 1100;

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ buy?: string; qty?: string; option?: string }>();
  const buyProduct = getProduct(params.buy);

  const cart = useCartLines();
  const setCartQty = useCart((state) => state.setQty);
  const setCoupon = useCart((state) => state.setCoupon);
  const clearCart = useCart((state) => state.clear);
  const couponCode = useCart((state) => state.couponCode);
  const place = useOrders((state) => state.place);
  const push = useNotifications((state) => state.push);
  const fastTracking = useSettings((state) => state.fastTracking);
  const profile = useUser((state) => state.profile);
  const address = useSelectedAddress();

  const [buyQty, setBuyQty] = useState(() => {
    const wanted = Number.parseInt(params.qty ?? '1', 10) || 1;
    return Math.max(1, Math.min(wanted, maxQuantity(buyProduct?.stock ?? 1)));
  });
  const [speed, setSpeed] = useState<DeliverySpeed>('standard');
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [pickingAddress, setPickingAddress] = useState(false);
  const [approving, setApproving] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [openedAt] = useState(() => Date.now());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const lines: PriceLine[] = useMemo(
    () => (buyProduct ? [{ product: buyProduct, qty: buyQty, option: params.option }] : cart.lines),
    [buyProduct, buyQty, params.option, cart.lines],
  );
  const coupon = findCoupon(couponCode);
  const totals = useMemo(() => calculateTotals(lines, coupon, speed), [lines, coupon, speed]);

  if (lines.length === 0) {
    return (
      <View style={styles.screen}>
        <Header title="Checkout" />
        <View style={styles.empty}>
          <EmptyState
            illustration="cart"
            title="There is nothing to check out"
            message="Add something to your cart first."
            actionLabel="Continue shopping"
            onAction={() => router.dismissTo('/')}
          />
        </View>
      </View>
    );
  }

  const pace = fastTracking ? 'demo' : 'real';
  const arrival = (choice: DeliverySpeed) => {
    if (pace === 'demo') return `Demo tracking, about ${choice === 'express' ? 5 : 10} minutes`;
    return `Arrives ${formatDay(deliveryTime({ createdAt: openedAt, pace, speed: choice }))}`;
  };
  const standardFee = calculateTotals(lines, coupon, 'standard').delivery;
  const contactValid = Object.keys(validateProfile(profile)).length === 0;

  const finish = () => {
    if (!address || placing) return;
    setApproving(false);
    setPlacing(true);
    timer.current = setTimeout(() => {
      const order = place({
        items: lines.map(({ product, qty, option }) => ({
          productId: product.id,
          name: product.name,
          option,
          price: product.price,
          mrp: product.mrp,
          qty,
        })),
        address,
        contact: profile,
        payment,
        speed,
        pace,
        couponCode: totals.couponDiscount > 0 ? coupon?.code : undefined,
        totals,
      });
      push({
        kind: 'order',
        title: 'Order confirmed',
        body: `${order.id}, ${formatPrice(totals.total)}, ${payment === 'cod' ? 'pay on delivery' : 'paid with Demo UPI'}.`,
        href: `/orders/${order.id}`,
      });
      router.replace(`/order-confirmed/${order.id}`);
      if (!buyProduct) clearCart();
      else if (totals.couponDiscount > 0) setCoupon(null);
    }, PROCESSING_MS);
  };

  const submit = () => {
    if (!address) {
      setPickingAddress(true);
      showToast({ message: 'Choose where to deliver first', icon: 'map-pin' });
      return;
    }
    if (!contactValid) {
      showToast({ message: 'Check your name, phone and email', icon: 'circle-alert' });
      router.push('/profile-edit');
      return;
    }
    if (payment === 'demo-upi') setApproving(true);
    else finish();
  };

  return (
    <View style={styles.screen}>
      <Header title="Checkout" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        pointerEvents={placing ? 'none' : 'auto'}
      >
        <Section
          title="Deliver to"
          action={address ? 'Change' : undefined}
          onAction={() => setPickingAddress(true)}
        >
          {address ? (
            <AddressSummary address={address} />
          ) : (
            <Button
              label="Choose an address"
              icon="map-pin"
              variant="outline"
              onPress={() => setPickingAddress(true)}
            />
          )}
        </Section>

        <Section title="Contact" action="Edit" onAction={() => router.push('/profile-edit')}>
          <View style={styles.contact}>
            <Text variant="bodyStrong">{profile.name || 'Add your name'}</Text>
            <Text variant="label" color={colors.inkSoft}>
              {[profile.phone, profile.email].filter(Boolean).join(', ') || 'Add a phone and email'}
            </Text>
            {contactValid ? null : (
              <Text variant="label" color={colors.danger}>
                Some details are missing or not valid
              </Text>
            )}
          </View>
        </Section>

        <Section title="Items">
          <View style={styles.items}>
            {lines.map((line) => (
              <CartLineRow
                key={`${line.product.id}-${line.option ?? ''}`}
                product={line.product}
                option={line.option}
                qty={line.qty}
                onQtyChange={(qty) => {
                  if (buyProduct) setBuyQty(qty);
                  else {
                    const match = cart.lines.find(
                      (entry) =>
                        entry.product.id === line.product.id && entry.option === line.option,
                    );
                    if (match) setCartQty(match.item.key, qty);
                  }
                }}
              />
            ))}
          </View>
        </Section>

        <Section title="Delivery">
          <ChoiceList
            label="Delivery speed"
            value={speed}
            onChange={setSpeed}
            options={[
              {
                value: 'standard',
                icon: 'truck',
                title:
                  standardFee === 0 ? 'Standard, free' : `Standard, ${formatPrice(standardFee)}`,
                detail: arrival('standard'),
              },
              {
                value: 'express',
                icon: 'zap',
                title: `Express, ${formatPrice(standardFee + EXPRESS_FEE)}`,
                detail: arrival('express'),
              },
            ]}
          />
        </Section>

        <Section title="Payment">
          <ChoiceList
            label="Payment method"
            value={payment}
            onChange={setPayment}
            options={[
              {
                value: 'cod',
                icon: 'banknote',
                title: 'Cash on Delivery',
                detail: 'Pay when it reaches you',
              },
              {
                value: 'demo-upi',
                icon: 'qr-code',
                title: 'Demo UPI',
                detail: 'A simulation, no real payment',
              },
            ]}
          />
        </Section>

        <Section title="Summary">
          <View style={styles.summary}>
            <CouponRow coupon={coupon} totals={totals} />
            <PriceSummary totals={totals} couponCode={coupon?.code} />
          </View>
        </Section>

        <View style={styles.note}>
          <Icon name="info" size={18} color={colors.inkSoft} />
          <Text variant="label" color={colors.inkSoft} style={styles.noteText}>
            SP-ZONE is a demonstration. No real order is sent and nothing is charged.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <View>
          <Text variant="caption" color={colors.inkSoft}>
            Total
          </Text>
          <Text variant="title">{formatPrice(totals.total)}</Text>
        </View>
        <Button label="Place order" loading={placing} style={styles.place} onPress={submit} />
      </View>

      <AddressSheet visible={pickingAddress} onClose={() => setPickingAddress(false)} />
      <DemoUpiSheet
        visible={approving}
        amount={totals.total}
        onApprove={finish}
        onDecline={() => {
          setApproving(false);
          showToast({ message: 'Demo payment declined, no order placed', icon: 'circle-x' });
        }}
      />
    </View>
  );
}

interface SectionProps {
  title: string;
  action?: string;
  onAction?: () => void;
  children: ReactNode;
}

function Section({ title, action, onAction, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHead}>
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
        {action ? (
          <Pressable
            onPress={onAction}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={`${action} ${title}`}
          >
            <Text variant="labelStrong" color={colors.accent}>
              {action}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  empty: { flex: 1, justifyContent: 'center', paddingBottom: 80 },
  content: { paddingHorizontal: gutter, paddingTop: 8, paddingBottom: 32, gap: 32 },
  section: { gap: 14 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  contact: { gap: 2 },
  items: { gap: 20 },
  summary: { gap: 20 },
  note: {
    flexDirection: 'row',
    gap: 10,
    padding: 15,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  noteText: { flex: 1 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: gutter,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  place: { flex: 1 },
});

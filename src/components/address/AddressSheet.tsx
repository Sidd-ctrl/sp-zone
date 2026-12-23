import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Button, EmptyState, Icon, Sheet } from '@/components/ui';
import { useUser } from '@/store/user';
import { colors } from '@/theme/tokens';

import { AddressSummary } from './AddressCard';

/** Picks the delivery address. Used from Home and from checkout. */
export function AddressSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const addresses = useUser((state) => state.addresses);
  const selectedId = useUser((state) => state.selectedAddressId);
  const select = useUser((state) => state.selectAddress);

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Deliver to"
      footer={
        <Button
          label="Add a new address"
          icon="plus"
          variant="soft"
          style={styles.button}
          onPress={() => {
            onClose();
            router.push('/addresses/edit');
          }}
        />
      }
    >
      {addresses.length === 0 ? (
        <EmptyState
          illustration="address"
          title="No saved addresses"
          message="Add one so we know where to send your orders."
        />
      ) : null}
      {addresses.map((address) => {
        const selected = address.id === selectedId;
        return (
          <Pressable
            key={address.id}
            style={styles.row}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => {
              select(address.id);
              onClose();
            }}
          >
            <AddressSummary
              address={address}
              trailing={
                selected ? <Icon name="check" color={colors.accent} strokeWidth={2.4} /> : null
              }
            />
          </Pressable>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 12 },
  button: { flex: 1 },
});

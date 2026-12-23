import { useRouter } from 'expo-router';

import { IconButton } from '@/components/ui';
import { openCart } from '@/navigation/openCart';
import { useCartCount } from '@/store/cart';

export function CartHeaderButton({ tone }: { tone?: 'plain' | 'soft' | 'white' }) {
  const router = useRouter();
  const count = useCartCount();
  return (
    <IconButton
      icon="shopping-bag"
      label="Cart"
      tone={tone}
      badge={count}
      onPress={() => openCart(router)}
    />
  );
}

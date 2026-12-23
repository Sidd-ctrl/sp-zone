import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, Text, type IconName } from '@/components/ui';
import { colors } from '@/theme/tokens';
import type { Address, AddressLabel } from '@/types';

export const addressIcons: Record<AddressLabel, IconName> = {
  Home: 'house',
  Work: 'briefcase',
  Other: 'map-pin',
};

export const formatAddress = (address: Address) =>
  [address.line1, address.line2, `${address.city}, ${address.state} ${address.pincode}`]
    .filter((part) => part.trim())
    .join(', ');

/** Address text with its label icon. `trailing` holds a tick, a chevron or nothing. */
export function AddressSummary({ address, trailing }: { address: Address; trailing?: ReactNode }) {
  return (
    <View style={styles.row}>
      <View style={styles.icon}>
        <Icon name={addressIcons[address.label]} size={20} />
      </View>
      <View style={styles.text}>
        <Text variant="bodyStrong">{address.label}</Text>
        <Text variant="label" color={colors.inkSoft}>
          {formatAddress(address)}
        </Text>
        <Text variant="label" color={colors.inkSoft}>
          {address.name}, {address.phone}
        </Text>
      </View>
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  text: { flex: 1, gap: 1 },
});

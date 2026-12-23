import { StyleSheet, View } from 'react-native';

import { Icon, PressableScale, Text, type IconName } from '@/components/ui';
import { colors } from '@/theme/tokens';

interface MenuRowProps {
  icon: IconName;
  label: string;
  detail?: string;
  danger?: boolean;
  /** Off for rows that act in place instead of opening a screen. */
  chevron?: boolean;
  onPress: () => void;
}

export function MenuRow({ icon, label, detail, danger, chevron = true, onPress }: MenuRowProps) {
  const color = danger ? colors.danger : colors.ink;
  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.985}
      accessibilityLabel={detail ? `${label}. ${detail}` : label}
      contentStyle={styles.row}
    >
      <Icon name={icon} color={color} />
      <View style={styles.text}>
        <Text variant="bodyStrong" color={color}>
          {label}
        </Text>
        {detail ? (
          <Text variant="label" color={colors.inkSoft}>
            {detail}
          </Text>
        ) : null}
      </View>
      {chevron && !danger ? <Icon name="chevron-right" size={20} color={colors.inkMuted} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 15, paddingVertical: 8 },
  text: { flex: 1, gap: 1 },
});

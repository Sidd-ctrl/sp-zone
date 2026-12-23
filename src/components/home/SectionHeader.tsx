import { StyleSheet, View } from 'react-native';

import { Icon, PressableScale, Text } from '@/components/ui';
import { colors, gutter } from '@/theme/tokens';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  color?: string;
}

export function SectionHeader({ title, onSeeAll, color = colors.ink }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text variant="heading" color={color} style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {onSeeAll ? (
        <PressableScale
          onPress={onSeeAll}
          hitSlop={12}
          accessibilityLabel={`See all: ${title}`}
          contentStyle={styles.link}
        >
          <Text variant="labelStrong" color={color}>
            See all
          </Text>
          <Icon name="arrow-right" size={16} color={color} />
        </PressableScale>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: gutter, marginBottom: 14 },
  title: { flex: 1 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 28 },
});

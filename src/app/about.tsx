import Constants from 'expo-constants';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header, LogoMark, Text } from '@/components/ui';
import { products } from '@/data/products';
import { colors, gutter } from '@/theme/tokens';

const paragraphs: [string, string][] = [
  [
    'A demonstration store',
    `SP-ZONE shows how a full shopping app works, from search to order tracking. The ${products.length} products, their brands, prices, ratings and reviews are sample data. Nothing here is for sale.`,
  ],
  [
    'Your data stays here',
    'There is no account server. Your cart, wishlist, orders, addresses and profile are saved on this phone and removed when you uninstall the app or reset the demo.',
  ],
  [
    'Payments are simulated',
    'Cash on Delivery and Demo UPI only change what is written on the demo order. The app never asks for card, bank or UPI details.',
  ],
  [
    'Credits',
    'Type is a trimmed version of Mona Sans by GitHub, under the SIL Open Font License. Icons are Lucide, under the ISC License. Product photos are a mix of generated images and photographs from Unsplash.',
  ],
];

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <Header title="About" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
      >
        <View style={styles.brand}>
          <LogoMark size={62} />
          <View>
            <Text variant="title">SP-ZONE</Text>
            <Text variant="label" color={colors.inkMuted}>
              Version {Constants.expoConfig?.version ?? '1.0.0'}
            </Text>
          </View>
        </View>
        {paragraphs.map(([title, body]) => (
          <View key={title} style={styles.block}>
            <Text variant="subheading">{title}</Text>
            <Text color={colors.inkSoft}>{body}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: gutter, paddingTop: 12, gap: 26 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 18, marginBottom: 6 },
  block: { gap: 5 },
});

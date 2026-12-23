import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductBrowser } from '@/components/product/ProductBrowser';
import { Chip, Icon, IconButton, ProductImage, Text } from '@/components/ui';
import { useActivity } from '@/store/activity';
import { colors, fonts, gutter, radius } from '@/theme/tokens';
import { formatPrice } from '@/utils/format';
import { getSuggestions, popularSearches } from '@/utils/search';

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ q?: string }>();
  const [text, setText] = useState(params.q ?? '');
  const [submitted, setSubmitted] = useState(params.q ?? '');
  const [typing, setTyping] = useState(!params.q);
  const input = useRef<TextInputInstance>(null);

  const searches = useActivity((state) => state.searches);
  const recordSearch = useActivity((state) => state.recordSearch);
  const removeSearch = useActivity((state) => state.removeSearch);
  const clearSearches = useActivity((state) => state.clearSearches);
  const suggestions = useMemo(() => getSuggestions(text), [text]);

  const search = (query: string) => {
    const clean = query.trim();
    setText(clean);
    setSubmitted(clean);
    setTyping(false);
    recordSearch(clean);
    Keyboard.dismiss();
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.bar}>
        <IconButton
          icon="chevron-left"
          label="Go back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
        <View style={styles.field}>
          <Icon name="search" size={19} color={colors.inkSoft} />
          <TextInput
            ref={input}
            value={text}
            autoFocus={!params.q}
            style={styles.input}
            placeholder="Search products"
            placeholderTextColor={colors.inkMuted}
            selectionColor={colors.accent}
            returnKeyType="search"
            autoCorrect={false}
            maxFontSizeMultiplier={1.2}
            accessibilityLabel="Search products"
            onFocus={() => setTyping(true)}
            onChangeText={setText}
            onSubmitEditing={() => search(text)}
          />
          {text ? (
            <Pressable
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => {
                setText('');
                setTyping(true);
                input.current?.focus();
              }}
            >
              <Icon name="x" size={19} color={colors.inkSoft} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {typing ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[styles.panel, { paddingBottom: insets.bottom + 40 }]}
        >
          {text.trim() ? (
            suggestions.length > 0 ? (
              suggestions.map((item) => (
                <Pressable
                  key={`${item.kind}-${item.id}`}
                  style={styles.suggestion}
                  accessibilityRole="button"
                  onPress={() => {
                    recordSearch(item.kind === 'category' ? item.label : text);
                    Keyboard.dismiss();
                    router.push(
                      item.kind === 'category' ? `/category/${item.id}` : `/product/${item.id}`,
                    );
                  }}
                >
                  {item.kind === 'product' ? (
                    <ProductImage source={item.product.images[0]} style={styles.thumb} />
                  ) : (
                    <View style={[styles.thumb, styles.thumbIcon]}>
                      <Icon name="layout-grid" size={20} />
                    </View>
                  )}
                  <View style={styles.suggestionText}>
                    <Text variant="bodyStrong" numberOfLines={1}>
                      {item.label}
                    </Text>
                    <Text variant="label" color={colors.inkSoft}>
                      {item.kind === 'product' ? formatPrice(item.product.price) : 'Category'}
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={18} color={colors.inkMuted} />
                </Pressable>
              ))
            ) : (
              <Text color={colors.inkSoft} style={styles.none}>
                No products match “{text.trim()}”. Try a shorter word, like shoes or mug.
              </Text>
            )
          ) : (
            <>
              {searches.length > 0 ? (
                <View style={styles.block}>
                  <View style={styles.blockHead}>
                    <Text variant="subheading">Recent searches</Text>
                    <Text
                      variant="labelStrong"
                      color={colors.inkSoft}
                      accessibilityRole="button"
                      style={styles.clear}
                      onPress={clearSearches}
                    >
                      Clear
                    </Text>
                  </View>
                  {searches.map((query) => (
                    <View key={query} style={styles.recent}>
                      <Pressable
                        style={styles.recentMain}
                        accessibilityRole="button"
                        onPress={() => search(query)}
                      >
                        <Icon name="history" size={19} color={colors.inkMuted} />
                        <Text numberOfLines={1} style={styles.recentText}>
                          {query}
                        </Text>
                      </Pressable>
                      <IconButton
                        icon="x"
                        label={`Forget ${query}`}
                        color={colors.inkMuted}
                        onPress={() => removeSearch(query)}
                      />
                    </View>
                  ))}
                </View>
              ) : null}
              <View style={styles.block}>
                <Text variant="subheading">Try searching for</Text>
                <View style={styles.chips}>
                  {popularSearches.map((query) => (
                    <Chip key={query} label={query} onPress={() => search(query)} />
                  ))}
                </View>
              </View>
            </>
          )}
        </ScrollView>
      ) : (
        <ProductBrowser query={submitted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: 8,
    paddingRight: gutter,
    paddingBottom: 8,
  },
  field: {
    flex: 1,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    borderRadius: radius.md + 2,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    height: 50,
    padding: 0,
    fontFamily: fonts.medium,
    fontSize: 15.5,
    color: colors.ink,
  },
  panel: { paddingHorizontal: gutter, paddingTop: 8 },
  suggestion: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 8 },
  thumb: { width: 50, height: 50, borderRadius: radius.md },
  thumbIcon: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
  suggestionText: { flex: 1 },
  none: { paddingVertical: 20 },
  block: { marginTop: 10, marginBottom: 18 },
  blockHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  clear: { paddingVertical: 10, paddingLeft: 16 },
  recent: { flexDirection: 'row', alignItems: 'center', marginRight: -12 },
  recentMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 46 },
  recentText: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginTop: 12 },
});

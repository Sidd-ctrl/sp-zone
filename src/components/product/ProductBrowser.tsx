import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Chip, EmptyState, ProductGridSkeleton, Text } from '@/components/ui';
import { useGrid } from '@/hooks/useGrid';
import { useSettled } from '@/hooks/useSettled';
import { colors, gutter } from '@/theme/tokens';
import type { CategoryId, Filters, SortKey } from '@/types';
import { plural } from '@/utils/format';
import { countActiveFilters, emptyFilters, searchProducts, sortLabels } from '@/utils/search';

import { FilterSheet } from './FilterSheet';
import { ProductGrid } from './ProductGrid';
import { SortSheet } from './SortSheet';

interface ProductBrowserProps {
  query?: string;
  category?: CategoryId;
}

/** Results grid with sorting and filters. Shared by search and the category screens. */
export function ProductBrowser({ query = '', category }: ProductBrowserProps) {
  const base = useMemo<Filters>(
    () => ({ ...emptyFilters, categories: category ? [category] : [] }),
    [category],
  );
  const { cardWidth } = useGrid();
  const settled = useSettled();
  const [filters, setFilters] = useState<Filters>(base);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [open, setOpen] = useState<'filter' | 'sort' | null>(null);
  const [shownQuery, setShownQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setShownQuery(query), 180);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(
    () => searchProducts(shownQuery, filters, sort),
    [shownQuery, filters, sort],
  );
  const active = countActiveFilters(filters, category);
  const loading = !settled || shownQuery !== query;
  const toggle = (patch: Partial<Filters>, on: boolean, off: Partial<Filters>) =>
    setFilters((current) => ({ ...current, ...(on ? off : patch) }));

  const cheap = filters.maxPrice === 999 && filters.minPrice === undefined;
  const loved = filters.minRating === 4.5;
  const reduced = filters.minDiscount === 40;

  return (
    <View style={styles.fill}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.toolbar}
        contentContainerStyle={styles.toolbarContent}
        keyboardShouldPersistTaps="handled"
      >
        <Chip
          icon="sliders-horizontal"
          label={active > 0 ? `Filter (${active})` : 'Filter'}
          selected={active > 0}
          onPress={() => setOpen('filter')}
        />
        <Chip
          label={sort === 'relevance' ? 'Sort' : sortLabels[sort]}
          accessibilityLabel={`Sort by ${sortLabels[sort]}`}
          trailingIcon="chevron-down"
          selected={sort !== 'relevance'}
          onPress={() => setOpen('sort')}
        />
        <Chip
          label="Under ₹1,000"
          selected={cheap}
          onPress={() =>
            toggle({ minPrice: undefined, maxPrice: 999 }, cheap, {
              minPrice: undefined,
              maxPrice: undefined,
            })
          }
        />
        <Chip
          label="Rated 4.5+"
          selected={loved}
          onPress={() => toggle({ minRating: 4.5 }, loved, { minRating: 0 })}
        />
        <Chip
          label="40% off or more"
          selected={reduced}
          onPress={() => toggle({ minDiscount: 40 }, reduced, { minDiscount: 0 })}
        />
      </ScrollView>

      {loading ? (
        <ProductGridSkeleton cardWidth={cardWidth} />
      ) : (
        <ProductGrid
          products={results}
          header={
            results.length > 0 ? (
              <Text variant="label" color={colors.inkMuted} style={styles.count}>
                {plural(results.length, 'product')}
              </Text>
            ) : null
          }
          empty={
            <EmptyState
              illustration="search"
              title="Nothing matches yet"
              message={
                active > 0
                  ? 'Your filters are hiding everything. Clear them to see more.'
                  : `We could not find “${shownQuery}”. Try a shorter word, like shoes or mug.`
              }
              actionLabel={active > 0 ? 'Clear filters' : undefined}
              onAction={active > 0 ? () => setFilters(base) : undefined}
            />
          }
        />
      )}

      <FilterSheet
        visible={open === 'filter'}
        filters={filters}
        lockedCategory={category}
        countFor={(draft) => searchProducts(shownQuery, draft, 'relevance').length}
        onApply={(next) => {
          setFilters(next);
          setOpen(null);
        }}
        onClose={() => setOpen(null)}
      />
      <SortSheet
        visible={open === 'sort'}
        value={sort}
        onChange={setSort}
        onClose={() => setOpen(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  toolbar: { flexGrow: 0, flexShrink: 0 },
  toolbarContent: { gap: 8, paddingHorizontal: gutter, paddingTop: 4, paddingBottom: 10 },
  count: { paddingHorizontal: gutter, marginBottom: -10 },
});

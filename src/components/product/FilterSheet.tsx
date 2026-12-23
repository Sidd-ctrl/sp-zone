import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Chip, Field, Sheet, Text } from '@/components/ui';
import { categories } from '@/data/categories';
import type { CategoryId, Filters } from '@/types';
import { plural } from '@/utils/format';
import { emptyFilters } from '@/utils/search';

interface FilterSheetProps {
  visible: boolean;
  filters: Filters;
  lockedCategory?: CategoryId;
  countFor: (filters: Filters) => number;
  onApply: (filters: Filters) => void;
  onClose: () => void;
}

const priceBands: { label: string; min?: number; max?: number }[] = [
  { label: 'Under ₹1,000', max: 999 },
  { label: '₹1,000 to ₹2,999', min: 1000, max: 2999 },
  { label: '₹3,000 to ₹9,999', min: 3000, max: 9999 },
  { label: '₹10,000 and up', min: 10000 },
];

const digits = (text: string) => text.replace(/\D/g, '').slice(0, 7);
const toNumber = (text: string) => (text ? Number(text) : undefined);

export function FilterSheet(props: FilterSheetProps) {
  // Remounting on open starts every visit from the filters currently applied.
  const [session, setSession] = useState(0);
  const [wasVisible, setWasVisible] = useState(props.visible);
  if (props.visible !== wasVisible) {
    setWasVisible(props.visible);
    if (props.visible) setSession(session + 1);
  }
  return <FilterSheetContent key={session} {...props} />;
}

function FilterSheetContent({
  visible,
  filters,
  lockedCategory,
  countFor,
  onApply,
  onClose,
}: FilterSheetProps) {
  const [draft, setDraft] = useState(filters);
  const [minText, setMinText] = useState(filters.minPrice?.toString() ?? '');
  const [maxText, setMaxText] = useState(filters.maxPrice?.toString() ?? '');

  const setPrice = (min?: number, max?: number) => {
    setDraft((current) => ({ ...current, minPrice: min, maxPrice: max }));
    setMinText(min?.toString() ?? '');
    setMaxText(max?.toString() ?? '');
  };

  const reset = () => {
    setDraft({ ...emptyFilters, categories: lockedCategory ? [lockedCategory] : [] });
    setMinText('');
    setMaxText('');
  };

  const rangeError =
    draft.minPrice !== undefined && draft.maxPrice !== undefined && draft.minPrice > draft.maxPrice
      ? 'Lower than the minimum'
      : undefined;
  const count = rangeError ? 0 : countFor(draft);

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Filter"
      footer={
        <>
          <Button label="Clear all" variant="soft" onPress={reset} />
          <Button
            label={count === 0 ? 'No products match' : `Show ${plural(count, 'product')}`}
            style={styles.apply}
            disabled={count === 0}
            onPress={() => onApply(draft)}
          />
        </>
      }
    >
      {lockedCategory ? null : (
        <Section title="Category">
          {categories.map((category) => {
            const selected = draft.categories.includes(category.id);
            return (
              <Chip
                key={category.id}
                label={category.short}
                selected={selected}
                onPress={() =>
                  setDraft((current) => ({
                    ...current,
                    categories: selected
                      ? current.categories.filter((id) => id !== category.id)
                      : [...current.categories, category.id],
                  }))
                }
              />
            );
          })}
        </Section>
      )}

      <Section title="Price">
        {priceBands.map((band) => {
          const selected = draft.minPrice === band.min && draft.maxPrice === band.max;
          return (
            <Chip
              key={band.label}
              label={band.label}
              selected={selected}
              onPress={() => (selected ? setPrice() : setPrice(band.min, band.max))}
            />
          );
        })}
      </Section>
      <View style={styles.range}>
        <Field
          label="Minimum ₹"
          style={styles.rangeField}
          value={minText}
          keyboardType="number-pad"
          placeholder="0"
          onChangeText={(text) => {
            const clean = digits(text);
            setMinText(clean);
            setDraft((current) => ({ ...current, minPrice: toNumber(clean) }));
          }}
        />
        <Field
          label="Maximum ₹"
          style={styles.rangeField}
          value={maxText}
          keyboardType="number-pad"
          placeholder="Any"
          error={rangeError}
          onChangeText={(text) => {
            const clean = digits(text);
            setMaxText(clean);
            setDraft((current) => ({ ...current, maxPrice: toNumber(clean) }));
          }}
        />
      </View>

      <Section title="Discount">
        {[25, 35, 40, 45].map((value) => (
          <Chip
            key={value}
            label={`${value}% or more`}
            selected={draft.minDiscount === value}
            onPress={() =>
              setDraft((current) => ({
                ...current,
                minDiscount: current.minDiscount === value ? 0 : value,
              }))
            }
          />
        ))}
      </Section>

      <Section title="Customer rating">
        {[4.3, 4.5, 4.6].map((value) => (
          <Chip
            key={value}
            label={`${value} and up`}
            icon="star"
            selected={draft.minRating === value}
            onPress={() =>
              setDraft((current) => ({
                ...current,
                minRating: current.minRating === value ? 0 : value,
              }))
            }
          />
        ))}
      </Section>
    </Sheet>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="subheading">{title}</Text>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12, marginBottom: 24 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  range: { flexDirection: 'row', gap: 12, marginTop: -8, marginBottom: 26 },
  rangeField: { flex: 1 },
  apply: { flex: 1 },
});

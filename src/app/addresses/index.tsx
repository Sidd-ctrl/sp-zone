import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddressSummary } from '@/components/address/AddressCard';
import { Button, EmptyState, Header, Icon, Text } from '@/components/ui';
import { confirm, showToast } from '@/store/ui';
import { useUser } from '@/store/user';
import { colors, gutter, radius } from '@/theme/tokens';

export default function AddressesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const addresses = useUser((state) => state.addresses);
  const selectedId = useUser((state) => state.selectedAddressId);
  const select = useUser((state) => state.selectAddress);
  const remove = useUser((state) => state.removeAddress);

  return (
    <View style={styles.screen}>
      <Header title="Saved addresses" />
      <FlatList
        data={addresses}
        keyExtractor={(address) => address.id}
        contentContainerStyle={addresses.length === 0 ? styles.emptyWrap : styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const selected = item.id === selectedId;
          return (
            <View style={[styles.card, selected && styles.selected]}>
              <AddressSummary address={item} />
              <View style={styles.actions}>
                {selected ? (
                  <View style={styles.current}>
                    <Icon name="circle-check" size={18} color={colors.accent} />
                    <Text variant="labelStrong" color={colors.accent}>
                      Delivering here
                    </Text>
                  </View>
                ) : (
                  <Button
                    label="Deliver here"
                    size="md"
                    variant="soft"
                    style={styles.main}
                    onPress={() => {
                      select(item.id);
                      showToast({ message: `Delivering to ${item.label}`, icon: 'map-pin' });
                    }}
                  />
                )}
                <Button
                  label="Edit"
                  size="md"
                  variant="soft"
                  onPress={() =>
                    router.push({ pathname: '/addresses/edit', params: { id: item.id } })
                  }
                />
                <Button
                  label="Delete"
                  size="md"
                  variant="danger"
                  onPress={() =>
                    confirm({
                      title: `Delete ${item.label}?`,
                      message: 'Past orders keep their own copy of this address.',
                      confirmLabel: 'Delete',
                      destructive: true,
                      onConfirm: () => {
                        remove(item.id);
                        showToast({ message: 'Address deleted', icon: 'trash-2' });
                      },
                    })
                  }
                />
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            illustration="address"
            title="No saved addresses"
            message="Add one so checkout takes a single tap."
          />
        }
      />
      <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>
        <Button
          label="Add a new address"
          icon="plus"
          onPress={() => router.push('/addresses/edit')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { gap: 14, paddingHorizontal: gutter, paddingTop: 6, paddingBottom: 20 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center' },
  card: {
    gap: 16,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  selected: { borderColor: colors.accent },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  main: { flexGrow: 1 },
  current: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 7 },
  footer: { paddingHorizontal: gutter, paddingTop: 12 },
});

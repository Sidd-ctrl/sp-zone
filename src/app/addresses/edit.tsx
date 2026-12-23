import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { addressIcons } from '@/components/address/AddressCard';
import { FormScreen } from '@/components/layout/FormScreen';
import { Button, Chip, Field, Text } from '@/components/ui';
import { showToast } from '@/store/ui';
import { useUser } from '@/store/user';
import type { Address, AddressLabel } from '@/types';
import { validateAddress, type Errors } from '@/utils/validate';

const labels: AddressLabel[] = ['Home', 'Work', 'Other'];

export default function EditAddressScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const existing = useUser((state) => state.addresses.find((address) => address.id === id));
  const profile = useUser((state) => state.profile);
  const save = useUser((state) => state.saveAddress);

  const [form, setForm] = useState<Omit<Address, 'id'>>(
    () =>
      existing ?? {
        label: 'Home',
        name: profile.name,
        phone: profile.phone,
        line1: '',
        line2: '',
        city: '',
        state: '',
        pincode: '',
      },
  );
  const [errors, setErrors] = useState<Errors<Address>>({});

  const set = <K extends keyof Omit<Address, 'id'>>(key: K, value: Address[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = () => {
    const found = validateAddress(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      showToast({ message: 'Check the highlighted fields', icon: 'circle-alert' });
      return;
    }
    const clean: Omit<Address, 'id'> = {
      label: form.label,
      name: form.name.trim(),
      phone: form.phone,
      line1: form.line1.trim(),
      line2: form.line2.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode,
    };
    save(clean, existing?.id);
    showToast({ message: existing ? 'Address updated' : 'Address saved', icon: 'check' });
    router.back();
  };

  return (
    <FormScreen
      title={existing ? 'Edit address' : 'New address'}
      footer={<Button label="Save address" onPress={submit} />}
    >
      <View style={styles.group}>
        <Text variant="labelStrong">Save as</Text>
        <View style={styles.chips}>
          {labels.map((label) => (
            <Chip
              key={label}
              label={label}
              icon={addressIcons[label]}
              selected={form.label === label}
              onPress={() => set('label', label)}
            />
          ))}
        </View>
      </View>
      <Field
        label="Full name"
        value={form.name}
        error={errors.name}
        autoComplete="name"
        autoCapitalize="words"
        onChangeText={(text) => set('name', text)}
      />
      <Field
        label="Mobile number"
        value={form.phone}
        error={errors.phone}
        keyboardType="phone-pad"
        autoComplete="tel"
        maxLength={10}
        onChangeText={(text) => set('phone', text.replace(/\D/g, ''))}
      />
      <Field
        label="Flat, house or building"
        value={form.line1}
        error={errors.line1}
        autoComplete="street-address"
        onChangeText={(text) => set('line1', text)}
      />
      <Field
        label="Area or street (optional)"
        value={form.line2}
        onChangeText={(text) => set('line2', text)}
      />
      <View style={styles.row}>
        <Field
          label="PIN code"
          style={styles.flex}
          value={form.pincode}
          error={errors.pincode}
          keyboardType="number-pad"
          autoComplete="postal-code"
          maxLength={6}
          onChangeText={(text) => set('pincode', text.replace(/\D/g, ''))}
        />
        <Field
          label="City"
          style={styles.flex}
          value={form.city}
          error={errors.city}
          autoCapitalize="words"
          onChangeText={(text) => set('city', text)}
        />
      </View>
      <Field
        label="State"
        value={form.state}
        error={errors.state}
        autoCapitalize="words"
        returnKeyType="done"
        onChangeText={(text) => set('state', text)}
        onSubmitEditing={submit}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  group: { gap: 9 },
  chips: { flexDirection: 'row', gap: 9 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
});

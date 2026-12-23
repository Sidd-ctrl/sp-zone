import { useState } from 'react';

import { Field } from '@/components/ui';
import type { UserProfile } from '@/types';
import { validateProfile, type Errors } from '@/utils/validate';

/** Name, phone and email state with validation. Shared by Edit profile and Sign in. */
export function useProfileForm(initial: UserProfile) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Errors<UserProfile>>({});

  const set = (key: keyof UserProfile, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  /** Returns the cleaned profile, or undefined after marking what is wrong. */
  const validate = (): UserProfile | undefined => {
    const clean = { name: form.name.trim(), email: form.email.trim(), phone: form.phone };
    const found = validateProfile(clean);
    setErrors(found);
    return Object.keys(found).length === 0 ? clean : undefined;
  };

  return { form, errors, set, validate };
}

type ProfileFormState = ReturnType<typeof useProfileForm>;

export function ProfileFields({
  form,
  errors,
  set,
}: Pick<ProfileFormState, 'form' | 'errors' | 'set'>) {
  return (
    <>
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
        label="Email"
        value={form.email}
        error={errors.email}
        keyboardType="email-address"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={(text) => set('email', text)}
      />
    </>
  );
}

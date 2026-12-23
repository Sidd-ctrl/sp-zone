import { useRouter } from 'expo-router';

import { FormScreen } from '@/components/layout/FormScreen';
import { ProfileFields, useProfileForm } from '@/components/profile/ProfileForm';
import { Button, Text } from '@/components/ui';
import { showToast } from '@/store/ui';
import { useUser } from '@/store/user';
import { colors } from '@/theme/tokens';

export default function EditProfileScreen() {
  const router = useRouter();
  const profile = useUser((state) => state.profile);
  const update = useUser((state) => state.updateProfile);
  const { form, errors, set, validate } = useProfileForm(profile);

  const submit = () => {
    const clean = validate();
    if (!clean) return;
    update(clean);
    showToast({ message: 'Profile saved', icon: 'check' });
    router.back();
  };

  return (
    <FormScreen title="Edit profile" footer={<Button label="Save changes" onPress={submit} />}>
      <ProfileFields form={form} errors={errors} set={set} />
      <Text variant="label" color={colors.inkMuted}>
        These details stay on this phone. They are used as the contact on your demo orders.
      </Text>
    </FormScreen>
  );
}

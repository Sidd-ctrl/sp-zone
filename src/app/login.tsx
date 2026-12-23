import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProfileFields, useProfileForm } from '@/components/profile/ProfileForm';
import { Button, LogoMark, Text } from '@/components/ui';
import { useUser } from '@/store/user';
import { colors, gutter } from '@/theme/tokens';

/** Shown after logging out. Accounts live on this phone only, so there is no password. */
export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const profile = useUser((state) => state.profile);
  const signIn = useUser((state) => state.signIn);
  const [editing, setEditing] = useState(false);
  const { form, errors, set, validate } = useProfileForm({ name: '', email: '', phone: '' });

  const submit = () => {
    const clean = validate();
    if (clean) signIn(clean);
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 28 },
        ]}
      >
        <LogoMark size={68} />
        <View style={styles.copy}>
          <Text variant="hero" accessibilityRole="header">
            {editing ? 'Use your own details' : 'Welcome back to SP-ZONE'}
          </Text>
          <Text color={colors.inkSoft}>
            {editing
              ? 'They are saved on this phone only. There is no password.'
              : 'Your cart, wishlist and orders are still here.'}
          </Text>
        </View>
        {editing ? (
          <View style={styles.form}>
            <ProfileFields form={form} errors={errors} set={set} />
            <Button label="Start shopping" onPress={submit} />
            <Button label="Go back" variant="soft" onPress={() => setEditing(false)} />
          </View>
        ) : (
          <View style={styles.actions}>
            <Button
              label={`Continue as ${profile.name.split(' ')[0] || 'guest'}`}
              onPress={() => signIn()}
            />
            <Button label="Use different details" variant="soft" onPress={() => setEditing(true)} />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { flexGrow: 1, paddingHorizontal: gutter + 4, gap: 28 },
  copy: { gap: 8 },
  form: { gap: 18 },
  actions: { gap: 10, marginTop: 'auto' },
});

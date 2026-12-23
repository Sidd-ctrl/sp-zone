import type { TextStyle, ViewStyle } from 'react-native';

/** One accent, neutral greys, near-black ink. Everything visual reads from here. */
export const colors = {
  bg: '#FFFFFF',
  surface: '#F3F3F6',
  studio: '#EFEFF3',
  ink: '#0B0B0F',
  inkSoft: '#4E4E59',
  inkMuted: '#6C6C78',
  line: '#E5E5EB',
  accent: '#2B35FF',
  accentPressed: '#1D26D9',
  accentSoft: '#ECEDFF',
  onAccent: '#FFFFFF',
  success: '#0B7A53',
  successSoft: '#E6F4EE',
  danger: '#C8233A',
  dangerSoft: '#FCEBED',
  scrim: 'rgba(11, 11, 15, 0.48)',
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const;

/** Page gutter used by every screen. */
export const gutter = 20;

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;

export const fonts = {
  regular: 'ZoneSans-Regular',
  medium: 'ZoneSans-Medium',
  semibold: 'ZoneSans-SemiBold',
  bold: 'ZoneSans-Bold',
  display: 'ZoneSans-Display',
} as const;

export const type = {
  hero: { fontFamily: fonts.display, fontSize: 32, lineHeight: 36, letterSpacing: -0.6 },
  title: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30, letterSpacing: -0.4 },
  heading: { fontFamily: fonts.display, fontSize: 19, lineHeight: 25, letterSpacing: -0.2 },
  subheading: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 21 },
  label: { fontFamily: fonts.medium, fontSize: 13.5, lineHeight: 19 },
  labelStrong: { fontFamily: fonts.semibold, fontSize: 13.5, lineHeight: 19 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16 },
  tab: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 14 },
} satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof type;

export const shadow = {
  card: { boxShadow: '0px 6px 20px rgba(11, 11, 15, 0.07)' } as ViewStyle,
  float: { boxShadow: '0px 12px 32px rgba(11, 11, 15, 0.16)' } as ViewStyle,
} as const;

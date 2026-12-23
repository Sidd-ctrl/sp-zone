import type { Address, UserProfile } from '@/types';

export type Errors<T> = Partial<Record<keyof T, string>>;

export const isPhone = (value: string) => /^[6-9]\d{9}$/.test(value);
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
export const isPincode = (value: string) => /^[1-9]\d{5}$/.test(value);

export function validateProfile(profile: UserProfile): Errors<UserProfile> {
  const errors: Errors<UserProfile> = {};
  if (profile.name.trim().length < 2) errors.name = 'Enter your full name';
  if (!isPhone(profile.phone)) errors.phone = 'Enter a 10-digit mobile number';
  if (!isEmail(profile.email)) errors.email = 'Enter a valid email address';
  return errors;
}

export function validateAddress(address: Omit<Address, 'id'>): Errors<Address> {
  const errors: Errors<Address> = {};
  if (address.name.trim().length < 2) errors.name = 'Enter the name of the person receiving it';
  if (!isPhone(address.phone)) errors.phone = 'Enter a 10-digit mobile number';
  if (address.line1.trim().length < 3) errors.line1 = 'Enter a house, flat or building';
  if (address.city.trim().length < 2) errors.city = 'Enter a city';
  if (address.state.trim().length < 2) errors.state = 'Enter a state';
  if (!isPincode(address.pincode)) errors.pincode = 'Enter a 6-digit PIN code';
  return errors;
}

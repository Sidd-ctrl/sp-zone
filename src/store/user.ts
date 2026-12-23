import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Address, UserProfile } from '@/types';
import { deviceStorage, storageKey } from '@/utils/storage';

export const demoProfile: UserProfile = {
  name: 'Aarav Mohapatra',
  email: 'aarav@example.com',
  phone: '9876543210',
};

const demoAddresses: Address[] = [
  {
    id: 'demo-home',
    label: 'Home',
    name: 'Aarav Mohapatra',
    phone: '9876543210',
    line1: 'Flat 302, Neem Residency',
    line2: 'Saheed Nagar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pincode: '751007',
  },
  {
    id: 'demo-work',
    label: 'Work',
    name: 'Aarav Mohapatra',
    phone: '9876543210',
    line1: 'Tower B, 4th floor, Infocity',
    line2: 'Patia',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pincode: '751024',
  },
];

interface UserState {
  signedIn: boolean;
  profile: UserProfile;
  addresses: Address[];
  selectedAddressId: string | null;
  updateProfile: (profile: UserProfile) => void;
  signIn: (profile?: UserProfile) => void;
  signOut: () => void;
  saveAddress: (address: Omit<Address, 'id'>, id?: string) => string;
  removeAddress: (id: string) => void;
  selectAddress: (id: string) => void;
  reset: () => void;
}

const defaults = {
  signedIn: true,
  profile: demoProfile,
  addresses: demoAddresses,
  selectedAddressId: 'demo-home' as string | null,
};

export const useUser = create<UserState>()(
  persist(
    (set) => ({
      ...defaults,
      updateProfile: (profile) => set({ profile }),
      signIn: (profile) => set((state) => ({ signedIn: true, profile: profile ?? state.profile })),
      signOut: () => set({ signedIn: false }),
      saveAddress: (address, id) => {
        const addressId = id ?? `addr-${Date.now().toString(36)}`;
        set((state) => ({
          addresses: id
            ? state.addresses.map((item) => (item.id === id ? { ...address, id } : item))
            : [...state.addresses, { ...address, id: addressId }],
          selectedAddressId: id ? state.selectedAddressId : addressId,
        }));
        return addressId;
      },
      removeAddress: (id) =>
        set((state) => {
          const addresses = state.addresses.filter((item) => item.id !== id);
          return {
            addresses,
            selectedAddressId:
              state.selectedAddressId === id ? (addresses[0]?.id ?? null) : state.selectedAddressId,
          };
        }),
      selectAddress: (selectedAddressId) => set({ selectedAddressId }),
      reset: () => set(defaults),
    }),
    {
      name: storageKey('user'),
      version: 1,
      storage:
        deviceStorage<
          Pick<UserState, 'signedIn' | 'profile' | 'addresses' | 'selectedAddressId'>
        >(),
      partialize: ({ signedIn, profile, addresses, selectedAddressId }) => ({
        signedIn,
        profile,
        addresses,
        selectedAddressId,
      }),
    },
  ),
);

export const useSelectedAddress = () =>
  useUser((state) => state.addresses.find((address) => address.id === state.selectedAddressId));

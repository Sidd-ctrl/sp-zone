import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { deviceStorage, storageKey } from '@/utils/storage';

export interface SettingsValues {
  orderUpdates: boolean;
  offerAlerts: boolean;
  reduceMotion: boolean;
  fastTracking: boolean;
}

interface SettingsState extends SettingsValues {
  setSetting: (key: keyof SettingsValues, value: boolean) => void;
  reset: () => void;
}

const defaults: SettingsValues = {
  orderUpdates: true,
  offerAlerts: true,
  reduceMotion: false,
  fastTracking: true,
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      setSetting: (key, value) => set({ [key]: value }),
      reset: () => set(defaults),
    }),
    {
      name: storageKey('settings'),
      version: 1,
      storage: deviceStorage<SettingsValues>(),
      partialize: ({ orderUpdates, offerAlerts, reduceMotion, fastTracking }) => ({
        orderUpdates,
        offerAlerts,
        reduceMotion,
        fastTracking,
      }),
    },
  ),
);

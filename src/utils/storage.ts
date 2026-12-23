import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

/**
 * AsyncStorage that never throws. If saved data is unreadable it is dropped and the app starts
 * from defaults, instead of crashing on launch.
 */
const safeStorage: StateStorage = {
  getItem: async (name) => {
    try {
      const raw = await AsyncStorage.getItem(name);
      if (raw === null) return null;
      JSON.parse(raw);
      return raw;
    } catch (error) {
      console.warn(`Could not read "${name}" from storage`, error);
      await AsyncStorage.removeItem(name).catch(() => undefined);
      return null;
    }
  },
  setItem: async (name, value) => {
    try {
      await AsyncStorage.setItem(name, value);
    } catch (error) {
      console.warn(`Could not save "${name}"`, error);
    }
  },
  removeItem: async (name) => {
    try {
      await AsyncStorage.removeItem(name);
    } catch (error) {
      console.warn(`Could not remove "${name}"`, error);
    }
  },
};

export function deviceStorage<T>() {
  return createJSONStorage<T>(() => safeStorage);
}

export const storageKey = (name: string) => `spzone/${name}`;

import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { useSettings } from '@/store/settings';

/** False when the shopper turned motion off here or in Android's accessibility settings. */
export function useMotion(): boolean {
  const reduceInApp = useSettings((state) => state.reduceMotion);
  const [reduceInSystem, setReduceInSystem] = useState(false);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (active) setReduceInSystem(value);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduceInSystem,
    );
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return !reduceInApp && !reduceInSystem;
}

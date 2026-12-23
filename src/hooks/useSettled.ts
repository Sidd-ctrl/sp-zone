import { useEffect, useState } from 'react';

/** Turns true once the screen transition is over, so heavy lists do not slow the slide-in. */
export function useSettled(delay = 220): boolean {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return settled;
}

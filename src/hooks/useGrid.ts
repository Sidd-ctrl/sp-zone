import { useWindowDimensions } from 'react-native';

import { gutter } from '@/theme/tokens';

export const GRID_GAP = 14;

/** Two columns on phones, three on small tablets, four on large ones. */
export function useGrid() {
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const cardWidth = Math.floor((width - gutter * 2 - GRID_GAP * (columns - 1)) / columns);
  return { width, columns, cardWidth, railWidth: Math.min(cardWidth, 176) };
}

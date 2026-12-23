import Svg, { Circle, Ellipse, G, Path, Polygon, Rect } from 'react-native-svg';

import { colors } from '@/theme/tokens';

export type IllustrationName =
  'cart' | 'wishlist' | 'orders' | 'search' | 'notifications' | 'history' | 'address';

const ink = colors.ink;
const blue = colors.accent;
const grey = colors.studio;
const line = {
  stroke: ink,
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

function Artwork({ name }: { name: IllustrationName }) {
  switch (name) {
    case 'cart':
      return (
        <G>
          <Path d="M58 62h84l8 74a8 8 0 0 1-8 9H58a8 8 0 0 1-8-9z" fill="#FFFFFF" {...line} />
          <Path d="M80 74V52a20 20 0 0 1 40 0v22" fill="none" {...line} />
          <Polygon points="104,96 128,96 96,114 72,114" fill={blue} />
        </G>
      );
    case 'wishlist':
      return (
        <G>
          <Path
            d="M100 144S52 116 52 82a25 25 0 0 1 48-10 25 25 0 0 1 48 10c0 34-48 62-48 62z"
            fill="#FFFFFF"
            {...line}
          />
          <Polygon points="106,88 130,88 96,108 72,108" fill={blue} />
        </G>
      );
    case 'orders':
      return (
        <G>
          <Path d="M52 74l48-22 48 22v52l-48 24-48-24z" fill="#FFFFFF" {...line} />
          <Path d="M52 74l48 22 48-22M100 96v54" fill="none" {...line} />
          <Polygon points="70,65.8 86,58.5 134,80.4 118,87.8" fill={blue} />
        </G>
      );
    case 'search':
      return (
        <G>
          <Circle cx="92" cy="90" r="38" fill="#FFFFFF" {...line} />
          <Path d="M120 118l28 28" fill="none" {...line} strokeWidth={7} />
          <Polygon points="96,80 116,80 88,100 68,100" fill={blue} />
        </G>
      );
    case 'notifications':
      return (
        <G>
          <Path
            d="M60 126c8-8 10-18 10-36a30 30 0 0 1 60 0c0 18 2 28 10 36z"
            fill="#FFFFFF"
            {...line}
          />
          <Path d="M88 138a13 13 0 0 0 24 0" fill="none" {...line} />
          <Polygon points="104,88 122,88 96,104 78,104" fill={blue} />
        </G>
      );
    case 'history':
      return (
        <G>
          <Circle cx="100" cy="98" r="44" fill="#FFFFFF" {...line} />
          <Path d="M100 70v28" fill="none" {...line} />
          <Polygon points="100,93 122,103 122,111 96,101" fill={blue} />
        </G>
      );
    default:
      return (
        <G>
          <Path
            d="M100 148S60 112 60 84a40 40 0 0 1 80 0c0 28-40 64-40 64z"
            fill="#FFFFFF"
            {...line}
          />
          <Polygon points="104,74 124,74 96,94 76,94" fill={blue} />
        </G>
      );
  }
}

/** Empty-state drawings, all built around the slanted dash from the logo. */
export function Illustration({ name, size = 180 }: { name: IllustrationName; size?: number }) {
  return (
    <Svg width={size} height={size * 0.88} viewBox="0 14 200 176" accessible={false}>
      <Circle cx="100" cy="98" r="76" fill={grey} />
      <Ellipse cx="100" cy="160" rx="54" ry="6" fill="#DADAE2" />
      <Rect
        x="28"
        y="60"
        width="16"
        height="4"
        fill={blue}
        transform="skewX(-20) translate(22 0)"
      />
      <Rect
        x="158"
        y="120"
        width="12"
        height="4"
        fill={ink}
        transform="skewX(-20) translate(43 0)"
      />
      <Artwork name={name} />
    </Svg>
  );
}

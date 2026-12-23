import { memo } from 'react';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';

import { colors } from '@/theme/tokens';

import { iconData, type IconName, type IconNode } from './iconData';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  /** Fills the shape, used for active hearts, stars and tabs. */
  filled?: boolean;
  strokeWidth?: number;
}

function renderNode([tag, attributes]: IconNode, key: number) {
  switch (tag) {
    case 'path':
      return <Path key={key} d={attributes.d} />;
    case 'circle':
      return <Circle key={key} cx={attributes.cx} cy={attributes.cy} r={attributes.r} />;
    case 'rect':
      return (
        <Rect
          key={key}
          x={attributes.x}
          y={attributes.y}
          width={attributes.width}
          height={attributes.height}
          rx={attributes.rx}
          ry={attributes.ry ?? attributes.rx}
        />
      );
    case 'line':
      return (
        <Line
          key={key}
          x1={attributes.x1}
          y1={attributes.y1}
          x2={attributes.x2}
          y2={attributes.y2}
        />
      );
    case 'polyline':
      return <Polyline key={key} points={attributes.points ?? ''} />;
    default:
      return null;
  }
}

export const Icon = memo(function Icon({
  name,
  size = 22,
  color = colors.ink,
  filled = false,
  strokeWidth = 1.9,
}: IconProps) {
  const nodes = iconData[name] as readonly IconNode[];
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {nodes.map(renderNode)}
    </Svg>
  );
});

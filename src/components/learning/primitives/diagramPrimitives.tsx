import type { SVGProps } from 'react';

export function SvgArrowMarker({
  color,
  path = 'M 0 1 L 10 5 L 0 9 z',
  points,
  ...markerProps
}: Omit<SVGProps<SVGMarkerElement>, 'children' | 'color'> & {
  id: string;
  color: string;
  path?: string;
  points?: string;
}) {
  return (
    <marker {...markerProps}>
      {points ? <polygon points={points} fill={color} /> : <path d={path} fill={color} />}
    </marker>
  );
}

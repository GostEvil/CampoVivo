import Svg, { G, Rect } from 'react-native-svg';
import { colors } from '../../../theme';

// Geometria demonstrativa dos quadros 10b e 11 do Figma.
const modulos = [
  [20, 12, 1, 3], [4, 12, 2, 1], [8, 14, 5, 1], [18, 20, 3, 1], [18, 17, 3, 2],
  [16, 16, 1, 3], [13, 18, 2, 3], [12, 16, 4, 1], [9, 16, 2, 5], [17, 14, 4, 1],
  [18, 10, 2, 3], [14, 12, 2, 3], [16, 8, 5, 1], [12, 10, 4, 1], [9, 10, 2, 3],
  [6, 12, 3, 3], [0, 12, 5, 1], [1, 10, 2, 3], [7, 8, 4, 1], [4, 8, 2, 3],
  [0, 8, 3, 1], [12, 6, 1, 3], [10, 3, 3, 2], [8, 4, 1, 3], [11, 1, 2, 1], [8, 0, 2, 3],
];

export function QrIlustrativo({ tamanho }: { tamanho: number }) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 21 21" accessibilityRole="image" accessibilityLabel="Código QR ilustrativo">
      {modulos.map(([x, y, width, height]) => <Rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} fill={colors.primaryDark} />)}
      {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => (
        <G key={`${x}-${y}`} x={x} y={y}>
          <Rect width={7} height={7} fill={colors.primaryDark} />
          <Rect x={1} y={1} width={5} height={5} fill={colors.surface} />
          <Rect x={2} y={2} width={3} height={3} fill={colors.primaryDark} />
        </G>
      ))}
    </Svg>
  );
}

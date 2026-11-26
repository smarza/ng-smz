import { SmzTokenDefinition, SmzTokenGroup, token } from './token.models';

type Shade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;
const SHADES: Shade[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const palette = (name: string, hex: string[]): Record<string, SmzTokenDefinition> =>
  Object.fromEntries(SHADES.map((shade, index) => [String(shade), token('color', `#${hex[index]}`, `${name} ${shade}`)]));

/**
 * Camada primitiva: paletas e escalas brutas, sem papel. Não variam por modo e não viram variável CSS;
 * existem para os semânticos (e os temas dos apps) referenciarem: `'{blue.600}'`.
 */
export const SMZ_PRIMITIVE_TOKENS = {
  white: token('color', '#ffffff', 'Branco'),
  black: token('color', '#000000', 'Preto'),
  slate: palette('Slate', ['f8fafc', 'f1f5f9', 'e2e8f0', 'cbd5e1', '94a3b8', '64748b', '475569', '334155', '1e293b', '0f172a', '020617']),
  gray: palette('Gray', ['f9fafb', 'f3f4f6', 'e5e7eb', 'd1d5db', '9ca3af', '6b7280', '4b5563', '374151', '1f2937', '111827', '030712']),
  blue: palette('Blue', ['eff6ff', 'dbeafe', 'bfdbfe', '93c5fd', '60a5fa', '3b82f6', '2563eb', '1d4ed8', '1e40af', '1e3a8a', '172554']),
  red: palette('Red', ['fef2f2', 'fee2e2', 'fecaca', 'fca5a5', 'f87171', 'ef4444', 'dc2626', 'b91c1c', '991b1b', '7f1d1d', '450a0a']),
  green: palette('Green', ['f0fdf4', 'dcfce7', 'bbf7d0', '86efac', '4ade80', '22c55e', '16a34a', '15803d', '166534', '14532d', '052e16']),
  amber: palette('Amber', ['fffbeb', 'fef3c7', 'fde68a', 'fcd34d', 'fbbf24', 'f59e0b', 'd97706', 'b45309', '92400e', '78350f', '451a03']),
} satisfies SmzTokenGroup;

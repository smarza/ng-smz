import { SmzTokenDefinition, SmzTokenGroup, token } from './token.models';

type Shade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;
const SHADES: Shade[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const palette = (name: string, hex: string[]): Record<string, SmzTokenDefinition> =>
  Object.fromEntries(SHADES.map((shade, index) => [String(shade), token('color', `#${hex[index]}`, `${name} ${shade}`)]));

/**
 * Paleta de séries de gráfico: cinco cores, na ordem em que as séries as recebem (`chart.vivid1.1` a `chart.vivid1.5`).
 * O nome é o do enum `ColorPallete` do `@ngx-smz/core` com a inicial minúscula.
 */
const chartPalette = (name: string, hex: string[]): Record<string, SmzTokenDefinition> =>
  Object.fromEntries(hex.map((value, index) => [String(index + 1), token('color', `#${value}`, `Paleta de gráfico ${name}, cor ${index + 1}`)]));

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
  /**
   * Paletas que o configurador do `@ngx-smz/layout` oferece além das de cima. Cor primária: as do Tailwind
   * (`emerald` a `rose`, mais `green`, `amber` e `blue`, que já estão acima). Superfície: os neutros do Tailwind
   * (`zinc`, `neutral`, `stone`, mais `slate` e `gray`) e os três herdados dos temas antigos (`soho`, `viva`, `ocean`).
   */
  emerald: palette('Emerald', ['ecfdf5', 'd1fae5', 'a7f3d0', '6ee7b7', '34d399', '10b981', '059669', '047857', '065f46', '064e3b', '022c22']),
  lime: palette('Lime', ['f7fee7', 'ecfccb', 'd9f99d', 'bef264', 'a3e635', '84cc16', '65a30d', '4d7c0f', '3f6212', '365314', '1a2e05']),
  orange: palette('Orange', ['fff7ed', 'ffedd5', 'fed7aa', 'fdba74', 'fb923c', 'f97316', 'ea580c', 'c2410c', '9a3412', '7c2d12', '431407']),
  yellow: palette('Yellow', ['fefce8', 'fef9c3', 'fef08a', 'fde047', 'facc15', 'eab308', 'ca8a04', 'a16207', '854d0e', '713f12', '422006']),
  teal: palette('Teal', ['f0fdfa', 'ccfbf1', '99f6e4', '5eead4', '2dd4bf', '14b8a6', '0d9488', '0f766e', '115e59', '134e4a', '042f2e']),
  cyan: palette('Cyan', ['ecfeff', 'cffafe', 'a5f3fc', '67e8f9', '22d3ee', '06b6d4', '0891b2', '0e7490', '155e75', '164e63', '083344']),
  sky: palette('Sky', ['f0f9ff', 'e0f2fe', 'bae6fd', '7dd3fc', '38bdf8', '0ea5e9', '0284c7', '0369a1', '075985', '0c4a6e', '082f49']),
  indigo: palette('Indigo', ['eef2ff', 'e0e7ff', 'c7d2fe', 'a5b4fc', '818cf8', '6366f1', '4f46e5', '4338ca', '3730a3', '312e81', '1e1b4b']),
  violet: palette('Violet', ['f5f3ff', 'ede9fe', 'ddd6fe', 'c4b5fd', 'a78bfa', '8b5cf6', '7c3aed', '6d28d9', '5b21b6', '4c1d95', '2e1065']),
  purple: palette('Purple', ['faf5ff', 'f3e8ff', 'e9d5ff', 'd8b4fe', 'c084fc', 'a855f7', '9333ea', '7e22ce', '6b21a8', '581c87', '3b0764']),
  fuchsia: palette('Fuchsia', ['fdf4ff', 'fae8ff', 'f5d0fe', 'f0abfc', 'e879f9', 'd946ef', 'c026d3', 'a21caf', '86198f', '701a75', '4a044e']),
  pink: palette('Pink', ['fdf2f8', 'fce7f3', 'fbcfe8', 'f9a8d4', 'f472b6', 'ec4899', 'db2777', 'be185d', '9d174d', '831843', '500724']),
  rose: palette('Rose', ['fff1f2', 'ffe4e6', 'fecdd3', 'fda4af', 'fb7185', 'f43f5e', 'e11d48', 'be123c', '9f1239', '881337', '4c0519']),
  zinc: palette('Zinc', ['fafafa', 'f4f4f5', 'e4e4e7', 'd4d4d8', 'a1a1aa', '71717a', '52525b', '3f3f46', '27272a', '18181b', '09090b']),
  neutral: palette('Neutral', ['fafafa', 'f5f5f5', 'e5e5e5', 'd4d4d4', 'a3a3a3', '737373', '525252', '404040', '262626', '171717', '0a0a0a']),
  stone: palette('Stone', ['fafaf9', 'f5f5f4', 'e7e5e4', 'd6d3d1', 'a8a29e', '78716c', '57534e', '44403c', '292524', '1c1917', '0c0a09']),
  soho: palette('Soho', ['ececec', 'dedfdf', 'c4c4c6', 'adaeb0', '97979b', '7f8084', '6a6b70', '55565b', '3f4046', '2c2c34', '16161d']),
  viva: palette('Viva', ['f3f3f3', 'e7e7e8', 'cfd0d0', 'b7b8b9', '9fa1a1', '87898a', '6e7173', '565a5b', '3e4244', '262b2c', '0e1315']),
  ocean: palette('Ocean', ['fbfcfc', 'F7F9F8', 'EFF3F2', 'DADEDD', 'B1B7B6', '828787', '5F7274', '415B61', '29444E', '183240', '0c1920']),
  /** Paletas dos gráficos (`ChartColorSelector` do `@ngx-smz/core`). O tema troca uma cor em `primitive.chart.<paleta>.<n>`. */
  chart: {
    bright1: chartPalette('Bright1', ['01A5E4', '8DD7BF', 'FF96C5', 'FF5768', 'FFBF65']),
    bright2: chartPalette('Bright2', ['FC6328', 'FFD872', 'F2D4CC', 'E77577', '6C88C4']),
    bright3: chartPalette('Bright3', ['C05780', 'FF828B', 'E7C582', '00B0BA', '0065A2']),
    bright4: chartPalette('Bright4', ['00CDAC', 'FF6F68', 'FFDACC', 'FF60A8', 'CFF800']),
    bright5: chartPalette('Bright5', ['FF5C77', '4DD091', 'FFEC59', 'FFA23A', '74737A']),
    spring1: chartPalette('Spring1', ['AFDDD5', 'FFA700', 'FFCCDD', 'F56093', '64864A']),
    spring2: chartPalette('Spring2', ['DFE6E6', 'EFDEC0', 'FF7E5A', 'FFBD00', '7DB954']),
    spring3: chartPalette('Spring3', ['FEDDCB', 'FFC700', 'CEE8E5', 'C6C598', 'FEE100']),
    spring4: chartPalette('Spring4', ['FAC4C4', 'E9E7AD', 'FDBB9F', 'FFFFFF', 'EADCC3']),
    spring5: chartPalette('Spring5', ['EEF3B4', 'FFB27B', 'FF284B', '7ABAA1', 'CFEAE4']),
    summer1: chartPalette('Summer1', ['53CFDA', 'EFF2E6', 'FF7994', 'FFC900', 'FFED00']),
    summer2: chartPalette('Summer2', ['FF8860', 'F7D635', 'D6E8D9', 'F1C9C2', '1F3D51']),
    summer3: chartPalette('Summer3', ['FF3747', 'FF8B0F', 'FFD600', 'EAE45F', 'DDF5C2']),
    summer4: chartPalette('Summer4', ['FF458F', 'FF8352', 'DEE500', '00E1DF', '00C3AF']),
    summer5: chartPalette('Summer5', ['EDF7DD', '4FCBBB', '2494CC', 'EF39A7', 'FFAE90']),
    pastel1: chartPalette('Pastel1', ['ABDEE6', 'CBAACB', 'FFFFB5', 'FFCCB6', 'F3B0C3']),
    pastel2: chartPalette('Pastel2', ['FF968A', 'FFAEA5', 'FFC5BF', 'F6EAC2', 'ECD5E3']),
    pastel3: chartPalette('Pastel3', ['FF968A', 'FFAEA5', 'FFC5BF', 'FFD8BE', 'FFC8A2']),
    pastel4: chartPalette('Pastel4', ['D4F0F0', '8FCACA', 'CCE2CB', 'B6CFB6', '97C1A9']),
    pastel5: chartPalette('Pastel5', ['FCB9AA', 'FFDBCC', 'ECEAE4', 'A2E1DB', '55CBCD']),
    winter1: chartPalette('Winter1', ['445A67', '57838D', 'B4C9C7', 'F3BFB3', 'CCADB2']),
    winter2: chartPalette('Winter2', ['FFEFFF', 'F6F7FB', 'E0F8F5', 'BEEDE5', 'A7D9C9']),
    winter3: chartPalette('Winter3', ['50B4D8', '9EDDEF', 'F7E5D7', 'D7E2EA', '96B3C2']),
    winter4: chartPalette('Winter4', ['FFDAD1', 'FFEDDA', 'CAB3C1', '6E7B8F', '2E3332']),
    winter5: chartPalette('Winter5', ['C29BA3', 'E3BFB7', 'FFE4C9', 'B7EAF7', '8A9BA7']),
    gemstone1: chartPalette('Gemstone1', ['53051D', '9E1C5C', 'EF70AA', 'FF8C94', 'F12761']),
    gemstone2: chartPalette('Gemstone2', ['00C6C7', '96D5E2', '00ACA5', '006F60', '005245']),
    gemstone3: chartPalette('Gemstone3', ['EEAC4D', 'FFF2C3', 'EE84B3', '740E4C', 'E2035D']),
    gemstone4: chartPalette('Gemstone4', ['B57E79', 'FF6F68', '00E9E7', '006072', '5C2A2E']),
    gemstone5: chartPalette('Gemstone5', ['20503E', '187B30', '75E0B0', '2D8498', '4CB0A6']),
    autumn1: chartPalette('Autumn1', ['57291F', 'C0413B', 'D77B5F', 'FF9200', 'FFCD73']),
    autumn2: chartPalette('Autumn2', ['F7E5BF', 'C87505', 'F18E3F', 'E59579', 'C14C32']),
    autumn3: chartPalette('Autumn3', ['80003A', '8CB5B5', '6C3400', 'FFA400', 'EC410B']),
    autumn4: chartPalette('Autumn4', ['E63400', '8CB5B5', '6C3400', 'FFA400', '41222A']),
    autumn5: chartPalette('Autumn5', ['FFF7C2', 'FFB27B', 'FF7B80', 'BC7576', '696B7E']),
    vivid1: chartPalette('Vivid1', ['FF3784', '36A2EB', '4BC0C0', 'F77825', '9966FF']),
    vivid2: chartPalette('Vivid2', ['0074D9', 'FF4136', '2ECC40', 'FF851B', '7FDBFF']),
    vivid3: chartPalette('Vivid3', ['2D95EC', 'F6BA2A', 'F64D2A', '8ABB21', 'E2711D']),
    vivid4: chartPalette('Vivid4', ['EC1F24', '69BC45', '3651A2', 'F3EC1F', '6CCCDE']),
    vivid5: chartPalette('Vivid5', ['EC0F7B', 'F6831B', '97C93B', '6CC175', '6950A1']),
    vivid6: chartPalette('Vivid6', ['CD1724', '07B8FF', '34A300', '8D4D00', 'FFE700']),
    general1: chartPalette('General1', ['4573A7', 'AA4644', '89A54E', '71588F', '4298AF']),
    general2: chartPalette('General2', ['DB843D', '93A9D0', 'D09392', 'BACD96', 'A99BBE']),
    general3: chartPalette('General3', ['68D4CD', 'CFF67B', '94DAFB', 'FD8080', '6C838D']),
    general4: chartPalette('General4', ['26A0FC', '26E7A6', 'FEBC3B', 'FAB1B2', '8B75D7']),
    general5: chartPalette('General5', ['E64345', 'E48F1B', 'F7D027', '6BA547', '619ED6']),
    general6: chartPalette('General6', ['60CEED', '9CF168', 'F7EA4A', 'FBC543', 'FFC9ED']),
    general7: chartPalette('General7', ['64D0DA', '34B2E4', '065381', '8B103E', 'E34856']),
    general8: chartPalette('General8', ['FE912A', 'E6696E', 'B64D8B', '554D89', '003E59']),
    red1: chartPalette('Red1', ['4F2623', '632724', '923734', 'A93F3B', 'BA5754']),
    red2: chartPalette('Red2', ['D13A2C', 'E14A3B', 'F0594B', 'F76959', 'F7C6B5']),
    blue1: chartPalette('Blue1', ['2244A1', '345DB3', '537BD2', '6A94DD', '9DC2F7']),
    blue2: chartPalette('Blue2', ['2082CA', '3797D8', '44ABE8', '58C5EF', '78D8F5']),
    green1: chartPalette('Green1', ['39590A', '51761C', '689E2C', '91C637', 'A2D970']),
    green2: chartPalette('Green2', ['005F03', '0F8D00', '2EC500', '48DE48', '9FF3A1']),
    green3: chartPalette('Green3', ['CEC358', 'D7C819', 'E9DA1E', 'F0E785', 'F5F1B7']),
    green4: chartPalette('Green4', ['0D754E', '10A86F', '46B98C', '76CBA8', 'BBE4D4']),
    yellow1: chartPalette('Yellow1', ['A07900', 'C69A12', 'E5B72B', 'F1C04C', 'F1D185']),
    pink1: chartPalette('Pink1', ['C75B73', 'DA7B8E', 'E79099', 'E4A2A7', 'ECBCBC']),
    pink2: chartPalette('Pink2', ['F73E3E', 'F75D5D', 'F77C7C', 'F79B9B', 'F7BABA']),
    soft1: chartPalette('Soft1', ['FFCDD2', 'F8BBD0', 'E1BEE7', 'D1C4E9', 'C5CAE9']),
    soft2: chartPalette('Soft2', ['BBDEFB', 'B3E5FC', 'B2EBF2', 'B2DFDB', 'C8E6C9']),
    soft3: chartPalette('Soft3', ['DCEDC8', 'F0F4C3', 'FFECB3', 'FFE0B2', 'FFCCBC']),
  },
} satisfies SmzTokenGroup;

import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { AuraBaseDesignTokens } from '@primeuix/themes/aura/base';
import { Preset } from '@primeuix/themes/types';

const hephaestusPresetConfig: Preset<AuraBaseDesignTokens> = {
  semantic: {
    primary: {
      50:  '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbc73d',
      500: '#fbbf24', // Hephaestus main color
      600: '#f59e0b',
      700: '#d97706',
      800: '#b45309',
      900: '#92400e',
      950: '#451a03'
    },
    colorScheme: {
      light: {
        surface: {
          0:    '#ffffff',
          50:   '#f1f2f7', // Cinza claro
          100:  '#e2e4ec',
          200:  '#cfd2dc',
          300:  '#b7bbc7',
          400:  '#9fa3af',
          500:  '#878b97',
          600:  '#6e717c',
          700:  '#565861',
          800:  '#3f4047',
          900:  '#2a2b30',
          950:  '#1a1a1d'
        },
        formField: {
          background: '{surface.50}',
        }
      }
    },
  },
  components: {
    button: {
      colorScheme: {
        light: {
          root: {
            secondary: {
              // Tom secundário #64748b (slate) com texto claro
              background: '#64748b',
              hoverBackground: '#475569',
              activeBackground: '#334155',
              borderColor: '#64748b',
              hoverBorderColor: '#475569',
              activeBorderColor: '#334155',
              color: '#ffffff',
              hoverColor: '#ffffff',
              activeColor: '#ffffff'
            }
          }
        }
      }
    }
  }
};

export const HephaestusPreset = definePreset(Aura, hephaestusPresetConfig);

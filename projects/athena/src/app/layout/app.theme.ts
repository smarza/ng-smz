import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { AuraBaseDesignTokens } from '@primeuix/themes/aura/base';
import { Preset } from '@primeuix/themes/types';

const athenaPresetConfig: Preset<AuraBaseDesignTokens> = {
  semantic: {
    primary: {
      50:  '#fdf2f2',
      100: '#fde6e7',
      200: '#f9cfd1',
      300: '#f2a8ab',
      400: '#e56f74',
      500: '#970C10', // Athena main color
      600: '#860b0f',
      700: '#6f090c',
      800: '#59070a',
      900: '#430507',
      950: '#2a0304'
    },
    colorScheme: {
      light: {
        surface: {
          0:    '#ffffff',
          50:   '#f1f2f7',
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
          background: "{surface.50}",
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

export const AthenaPreset = definePreset(Aura, athenaPresetConfig);
import { TextStyle, Platform } from 'react-native';

const fontFamily = Platform.OS === 'android' ? 'Montserrat' : 'Montserrat';

export const typography: Record<string, TextStyle> = {
  headingXl: {
    fontFamily,
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -0.03 * 36,
    lineHeight: 36 * 1.02,
    color: '#fff',
  },
  headingLg: {
    fontFamily,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.025 * 28,
    lineHeight: 28 * 1.08,
    color: '#fff',
  },
  headingMd: {
    fontFamily,
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.02 * 20,
    lineHeight: 20 * 1.15,
    color: '#fff',
  },
  bodyLg: {
    fontFamily,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 15 * 1.7,
    color: '#8e9192',
  },
  bodySm: {
    fontFamily,
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 13 * 1.65,
    color: '#8e9192',
  },
  overline: {
    fontFamily,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.25 * 10,
    textTransform: 'uppercase',
  },
  sectionLabel: {
    fontFamily,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.2 * 11,
    textTransform: 'uppercase',
    color: '#8e9192',
  },
  button: {
    fontFamily,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.1 * 12,
    textTransform: 'uppercase',
  },
};

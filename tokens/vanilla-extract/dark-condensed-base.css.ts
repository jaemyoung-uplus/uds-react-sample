import { createTheme } from '@vanilla-extract/css';
import * as primitives from './primitives.css';

export const [darkCondensedBaseClass, vars] = createTheme({
  state: {
    stateLayerPressedlow: primitives.vars.alphaWhite8,
    stateLayerPressedhigh: primitives.vars.alphaBlack8,
    stateLayerFocused: primitives.vars.bwWhite
  },
  color: {
    iconBaseInverted: primitives.vars.bwDarkBlack,
    iconBasePrimary: primitives.vars.naturalGrayDark900,
    iconBaseSecondary: primitives.vars.naturalGrayDark500,
    iconBaseWhite: primitives.vars.bwWhite,
    iconBrandPrimary: primitives.vars.magentaDark500,
    iconBrandPrimaryhigh: primitives.vars.magentaDark300,
    iconBrandSecondary: primitives.vars.naturalGrayLight10,
    frameBaseHigh: primitives.vars.naturalGrayDark10,
    frameBaseLow: primitives.vars.naturalGrayDark10,
    backgroundBaseLow: primitives.vars.naturalGrayDark10,
    backgroundBaseLowlever1: primitives.vars.naturalGrayDark50,
    backgroundBaseLowlever2: primitives.vars.naturalGrayDark100,
    backgroundBaseHigh: primitives.vars.naturalGrayDark10,
    backgroundBaseHighlever1: primitives.vars.naturalGrayDark50,
    containerBaseLow: primitives.vars.naturalGrayDark10,
    containerBaseLowlever1: primitives.vars.naturalGrayDark50,
    containerBaseHigh: primitives.vars.naturalGrayDark10,
    containerBaseHighlever1: primitives.vars.naturalGrayDark50,
    containerBaseHigher: primitives.vars.naturalGrayDark100,
    containerBaseInvertedBlack: primitives.vars.naturalGrayDark900,
    containerBaseInvertedWhite: primitives.vars.bwDarkBlack,
    containerBaseWhite: primitives.vars.bwWhite,
    containerBrandPrimarylow: primitives.vars.magentaDark50,
    containerBrandPrimary: primitives.vars.magentaDark500,
    containerBrandPrimaryhigh: primitives.vars.magentaDark300,
    containerBrandSecondary: primitives.vars.naturalGrayDark200,
    textBasePrimary: primitives.vars.naturalGrayDark900,
    textBaseSecondary: primitives.vars.naturalGrayDark800,
    textBaseTertiary: primitives.vars.naturalGrayDark700,
    textBaseQuaternary: primitives.vars.naturalGrayDark600,
    textBaseWhite: primitives.vars.bwWhite,
    textBaseInvertedwhite: primitives.vars.bwDarkBlack,
    textBrandPrimary: primitives.vars.magentaDark600,
    textBrandPrimaryhigh: primitives.vars.magentaDark600,
    textBrandPrimaryhigher: primitives.vars.magentaDark500,
    textBrandSecondary: primitives.vars.naturalGrayLight10,
    borderBrandPrimary: primitives.vars.magentaDark500,
    borderBrandPrimaryhigh: primitives.vars.magentaDark600,
    borderBrandSecondary: primitives.vars.naturalGrayDark900,
    borderBasePrimary: primitives.vars.naturalGrayDark300,
    borderBaseSecondary: primitives.vars.naturalGrayDark300,
    borderBaseTertiary: primitives.vars.naturalGrayDark200
  },
  status: {
    containerSelected: primitives.vars.naturalGrayDark900,
    containerDisabled: primitives.vars.naturalGrayDark100,
    containerPositive: primitives.vars.greenDark50,
    containerNegative: primitives.vars.redDark50,
    containerInformative: primitives.vars.blueDark50,
    borderSelected: primitives.vars.bwWhite,
    borderDisabled: primitives.vars.alphaWhite24,
    borderPositive: primitives.vars.greenDark500,
    borderNegative: primitives.vars.redDark500,
    borderInformative: primitives.vars.blueDark600,
    iconSelected: primitives.vars.bwWhite,
    iconDisabled: primitives.vars.alphaWhite16,
    iconDisabledwhite: primitives.vars.alphaWhite40,
    iconPositive: primitives.vars.greenDark500,
    iconNegative: primitives.vars.redDark500,
    iconInformative: primitives.vars.blueDark600,
    textSelected: primitives.vars.bwWhite,
    textDisabled: primitives.vars.alphaWhite16,
    textDisabledwhite: primitives.vars.alphaBlack40,
    textPositive: primitives.vars.greenDark400,
    textNegative: primitives.vars.redDark600,
    textInformative: primitives.vars.blueDark600
  },
  OS: {
    reverse1: primitives.vars.bwDarkBlack,
    reverse2: primitives.vars.bwWhite
  },
  typeface: {
    typeface: primitives.vars.pretendard
  },
  display: {
    large: primitives.vars.36,
    base: primitives.vars.28
  },
  title: {
    large: primitives.vars.24,
    base: primitives.vars.20,
    small: primitives.vars.18,
    xSmall: primitives.vars.16
  },
  body: {
    large: primitives.vars.18,
    base: primitives.vars.16,
    small: primitives.vars.14,
    xSmall: primitives.vars.12
  },
  label: {
    xLarge: primitives.vars.18,
    large: primitives.vars.16,
    base: primitives.vars.14,
    small: primitives.vars.12,
    xSmall: primitives.vars.10,
    heightnone: primitives.vars.none
  },
  layout: {
    gap4: '4',
    gap8: '8',
    gap16: '16',
    insety4: '4',
    insety8: '8',
    insety12: '12',
    insety16: '16',
    insety20: '20',
    insety24: '24',
    insety28: '28',
    insety32: '32',
    insety36: '36',
    insety40: '40',
    insetyNone: '0',
    insetx16: '16',
    insetx20: '20',
    insetxNone: '0'
  },
  component: {
    inset2: '2',
    inset4: '4',
    inset6: '6',
    inset8: '8',
    inset10: '10',
    inset12: '12',
    inset14: '14',
    inset16: '16',
    inset18: '18',
    inset20: '20',
    insetNone: '0',
    gap2: '2',
    gap4: '4',
    gap6: '6',
    gap8: '8',
    gap10: '10',
    gap12: '12',
    gap14: '14',
    gap16: '16',
    gap18: '18',
    gap20: '20',
    gapNone: '0'
  },
  width: {
    1: '1',
    2: '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
});

export const darkCondensedBaseTheme = darkCondensedBaseClass;
export default { darkCondensedBaseTheme, vars };

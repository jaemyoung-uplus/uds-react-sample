import { createTheme } from '@vanilla-extract/css';
import * as primitives from './primitives.css';

export const [lightCondensedBaseClass, vars] = createTheme({
  state: {
    stateLayerPressedlow: primitives.vars.alphaBlack16,
    stateLayerPressedhigh: primitives.vars.alphaWhite16,
    stateLayerFocused: primitives.vars.bwLightBlack
  },
  color: {
    iconBaseInverted: primitives.vars.bwWhite,
    iconBasePrimary: primitives.vars.bwLightBlack,
    iconBaseSecondary: primitives.vars.naturalGrayLight500,
    iconBaseWhite: primitives.vars.bwWhite,
    iconBrandPrimary: primitives.vars.magentaLight300,
    iconBrandPrimaryhigh: primitives.vars.magentaLight600,
    iconBrandSecondary: primitives.vars.bwLightBlack,
    frameBaseHigh: primitives.vars.naturalGrayLight50,
    frameBaseLow: primitives.vars.naturalGrayLight10,
    backgroundBaseLow: primitives.vars.naturalGrayLight10,
    backgroundBaseLowlever1: primitives.vars.naturalGrayLight10,
    backgroundBaseLowlever2: primitives.vars.naturalGrayLight10,
    backgroundBaseHigh: primitives.vars.naturalGrayLight50,
    backgroundBaseHighlever1: primitives.vars.naturalGrayLight50,
    containerBaseLow: primitives.vars.naturalGrayLight10,
    containerBaseLowlever1: primitives.vars.naturalGrayLight10,
    containerBaseHigh: primitives.vars.naturalGrayLight50,
    containerBaseHighlever1: primitives.vars.naturalGrayLight50,
    containerBaseHigher: primitives.vars.naturalGrayLight100,
    containerBaseInvertedBlack: primitives.vars.bwLightBlack,
    containerBaseInvertedWhite: primitives.vars.bwWhite,
    containerBaseWhite: primitives.vars.bwWhite,
    containerBrandPrimarylow: primitives.vars.magentaLight10,
    containerBrandPrimary: primitives.vars.magentaLight300,
    containerBrandPrimaryhigh: primitives.vars.magentaLight500,
    containerBrandSecondary: primitives.vars.bwLightBlack,
    textBasePrimary: primitives.vars.bwLightBlack,
    textBaseSecondary: primitives.vars.naturalGrayLight800,
    textBaseTertiary: primitives.vars.naturalGrayLight700,
    textBaseQuaternary: primitives.vars.naturalGrayLight600,
    textBaseWhite: primitives.vars.bwWhite,
    textBaseInvertedwhite: primitives.vars.bwWhite,
    textBrandPrimary: primitives.vars.magentaLight300,
    textBrandPrimaryhigh: primitives.vars.magentaLight500,
    textBrandPrimaryhigher: primitives.vars.magentaLight600,
    textBrandSecondary: primitives.vars.bwLightBlack,
    borderBrandPrimary: primitives.vars.magentaLight300,
    borderBrandPrimaryhigh: primitives.vars.magentaLight500,
    borderBrandSecondary: primitives.vars.bwLightBlack,
    borderBasePrimary: primitives.vars.bwLightBlack,
    borderBaseSecondary: primitives.vars.naturalGrayLight300,
    borderBaseTertiary: primitives.vars.naturalGrayLight200
  },
  status: {
    containerSelected: primitives.vars.bwLightBlack,
    containerDisabled: primitives.vars.naturalGrayLight100,
    containerPositive: primitives.vars.greenLight10,
    containerNegative: primitives.vars.redLight10,
    containerInformative: primitives.vars.blueLight10,
    borderSelected: primitives.vars.bwLightBlack,
    borderDisabled: primitives.vars.alphaBlack16,
    borderPositive: primitives.vars.greenLight500,
    borderNegative: primitives.vars.redLight400,
    borderInformative: primitives.vars.blueLight300,
    iconSelected: primitives.vars.bwLightBlack,
    iconDisabled: primitives.vars.alphaBlack40,
    iconDisabledwhite: primitives.vars.alphaWhite64,
    iconPositive: primitives.vars.greenLight500,
    iconNegative: primitives.vars.redLight400,
    iconInformative: primitives.vars.blueLight300,
    textSelected: primitives.vars.bwLightBlack,
    textDisabled: primitives.vars.alphaBlack40,
    textDisabledwhite: primitives.vars.alphaWhite40,
    textPositive: primitives.vars.greenLight600,
    textNegative: primitives.vars.redLight500,
    textInformative: primitives.vars.blueLight500
  },
  OS: {
    reverse1: primitives.vars.bwWhite,
    reverse2: primitives.vars.bwLightBlack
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

export const lightCondensedBaseTheme = lightCondensedBaseClass;
export default { lightCondensedBaseTheme, vars };

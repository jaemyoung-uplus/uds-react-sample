import { createTheme } from '@vanilla-extract/css';

export const [primitivesClass, vars] = createTheme({
  10: {
    10: '10'
  },
  12: {
    12: '12'
  },
  14: {
    14: '14'
  },
  16: {
    16: '16'
  },
  18: {
    18: '18'
  },
  20: {
    20: '20'
  },
  24: {
    24: '24'
  },
  28: {
    28: '28'
  },
  36: {
    36: '36'
  },
  bw: {
    lightBlack: '#1a1a1a',
    darkBlack: '#050505',
    white: '#ffffff'
  },
  naturalGray: {
    light10: '#fcfcfc',
    light50: '#f2f2f2',
    light100: '#ebebeb',
    light200: '#e0e0e0',
    light300: '#bdbdbd',
    light400: '#a8a8a8',
    light500: '#969696',
    light600: '#828282',
    light700: '#696969',
    light800: '#474747',
    light900: '#1a1a1a',
    dark10: '#0a0a0a',
    dark50: '#1f1f1f',
    dark100: '#262626',
    dark200: '#303030',
    dark300: '#474747',
    dark400: '#616161',
    dark500: '#6b6b6b',
    dark600: '#8a8a8a',
    dark700: '#adadad',
    dark800: '#d1d1d1',
    dark900: '#fafafa'
  },
  red: {
    light10: '#fdf1f1',
    light50: '#f9c8c8',
    light100: '#f6acac',
    light200: '#f17e7e',
    light300: '#ec5151',
    light400: '#e51a1a',
    light500: '#da0707',
    light600: '#b20606',
    light700: '#8b0404',
    light800: '#770404',
    light900: '#450202',
    dark10: '#231010',
    dark50: '#381919',
    dark100: '#462020',
    dark200: '#901414',
    dark300: '#b41818',
    dark400: '#d71d1d',
    dark500: '#e54343',
    dark600: '#fd6868',
    dark700: '#f29c9c',
    dark800: '#f6c0c0',
    dark900: '#fadbdb'
  },
  green: {
    light10: '#eefbee',
    light50: '#d5f6d5',
    light100: '#a3eba4',
    light200: '#79e27b',
    light300: '#4fd851',
    light400: '#2cc92e',
    light500: '#1fa321',
    light600: '#018303',
    light700: '#016f03',
    light800: '#015102',
    light900: '#013d01',
    dark10: '#0d1c0d',
    dark50: '#132a13',
    dark100: '#1c3f1d',
    dark200: '#046c05',
    dark300: '#259326',
    dark400: '#31c433',
    dark500: '#54d455',
    dark600: '#7cde7e',
    dark700: '#95e496',
    dark800: '#beefbe',
    dark900: '#dff6df'
  },
  blue: {
    light10: '#edf2fd',
    light50: '#c8d8f9',
    light100: '#a3bef5',
    light200: '#759ef0',
    light300: '#477eeb',
    light400: '#1a5de5',
    light500: '#064ad0',
    light600: '#05389e',
    light700: '#042e81',
    light800: '#032363',
    light900: '#021945',
    dark10: '#101623',
    dark50: '#192438',
    dark100: '#23314d',
    dark200: '#0e3481',
    dark300: '#144bb8',
    dark400: '#185adc',
    dark500: '#4379e5',
    dark600: '#72a0fe',
    dark700: '#8aacef',
    dark800: '#aec5f4',
    dark900: '#d2dff9'
  },
  magenta: {
    light10: '#fef1f7',
    light50: '#fbc1de',
    light100: '#f891c4',
    light200: '#f066ab',
    light300: '#fa2993',
    light400: '#f11e87',
    light500: '#e10975',
    light600: '#d5076e',
    light700: '#a30554',
    light800: '#72043b',
    light900: '#36021c',
    dark10: '#100a0d',
    dark50: '#36212b',
    dark100: '#63314a',
    dark200: '#c10663',
    dark300: '#e50675',
    dark400: '#f4067d',
    dark500: '#f91589',
    dark600: '#ee53a1',
    dark700: '#f77eba',
    dark800: '#faaed4',
    dark900: '#fddded'
  },
  lime: {
    lightLightLime: '#f3fac3',
    lightLime: '#d7e646'
  },
  pink: {
    lightLightPink: '#ffdeee',
    lightPink: '#f7bada'
  },
  alpha: {
    white0: '#ffffff00',
    white8: '#ffffff14',
    white16: '#ffffff28',
    white24: '#ffffff3d',
    white40: '#ffffff66',
    white64: '#ffffffa3',
    white80: '#ffffffcc',
    black0: '#1a1a1a00',
    black8: '#1a1a1a14',
    black16: '#1a1a1a28',
    black24: '#1a1a1a3d',
    black40: '#1a1a1a66',
    black64: '#1a1a1aa3',
    black80: '#1a1a1acc'
  },
  pretendard: {
    pretendard: 'pretendard'
  },
  bold: {
    bold: 'bold'
  },
  medium: {
    medium: 'medium'
  },
  none: {
    none: '0'
  }
});

export const primitivesTheme = primitivesClass;
export default { primitivesTheme, vars };

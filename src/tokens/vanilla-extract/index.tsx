// 🎯 테마 구현들
export const lightdefaultbaseTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const lightdefaulteasyTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const lightcondensedbaseTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const lightcondensedeasyTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const darkdefaultbaseTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const darkdefaulteasyTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const darkcondensedbaseTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

export const darkcondensedeasyTheme = {
  "10": '10',
  "12": '12',
  "14": '14',
  "16": '16',
  "18": '18',
  "20": '20',
  "24": '24',
  "28": '28',
  "36": '36',
  bw: {
    light: {
      black: '#1a1a1a'
    },
    dark: {
      black: '#050505'
    },
    white: '#ffffff'
  },
  naturalGray: {
    light: {
      "10": '#fcfcfc',
      "50": '#f2f2f2',
      "100": '#ebebeb',
      "200": '#e0e0e0',
      "300": '#bdbdbd',
      "400": '#a8a8a8',
      "500": '#969696',
      "600": '#828282',
      "700": '#696969',
      "800": '#474747',
      "900": '#1a1a1a'
    },
    dark: {
      "10": '#0a0a0a',
      "50": '#1f1f1f',
      "100": '#262626',
      "200": '#303030',
      "300": '#474747',
      "400": '#616161',
      "500": '#6b6b6b',
      "600": '#8a8a8a',
      "700": '#adadad',
      "800": '#d1d1d1',
      "900": '#fafafa'
    }
  },
  red: {
    light: {
      "10": '#fdf1f1',
      "50": '#f9c8c8',
      "100": '#f6acac',
      "200": '#f17e7e',
      "300": '#ec5151',
      "400": '#e51a1a',
      "500": '#da0707',
      "600": '#b20606',
      "700": '#8b0404',
      "800": '#770404',
      "900": '#450202'
    },
    dark: {
      "10": '#231010',
      "50": '#381919',
      "100": '#462020',
      "200": '#901414',
      "300": '#b41818',
      "400": '#d71d1d',
      "500": '#e54343',
      "600": '#fd6868',
      "700": '#f29c9c',
      "800": '#f6c0c0',
      "900": '#fadbdb'
    }
  },
  green: {
    light: {
      "10": '#eefbee',
      "50": '#d5f6d5',
      "100": '#a3eba4',
      "200": '#79e27b',
      "300": '#4fd851',
      "400": '#2cc92e',
      "500": '#1fa321',
      "600": '#018303',
      "700": '#016f03',
      "800": '#015102',
      "900": '#013d01'
    },
    dark: {
      "10": '#0d1c0d',
      "50": '#132a13',
      "100": '#1c3f1d',
      "200": '#046c05',
      "300": '#259326',
      "400": '#31c433',
      "500": '#54d455',
      "600": '#7cde7e',
      "700": '#95e496',
      "800": '#beefbe',
      "900": '#dff6df'
    }
  },
  blue: {
    light: {
      "10": '#edf2fd',
      "50": '#c8d8f9',
      "100": '#a3bef5',
      "200": '#759ef0',
      "300": '#477eeb',
      "400": '#1a5de5',
      "500": '#064ad0',
      "600": '#05389e',
      "700": '#042e81',
      "800": '#032363',
      "900": '#021945'
    },
    dark: {
      "10": '#101623',
      "50": '#192438',
      "100": '#23314d',
      "200": '#0e3481',
      "300": '#144bb8',
      "400": '#185adc',
      "500": '#4379e5',
      "600": '#72a0fe',
      "700": '#8aacef',
      "800": '#aec5f4',
      "900": '#d2dff9'
    }
  },
  magenta: {
    light: {
      "10": '#fef1f7',
      "50": '#fbc1de',
      "100": '#f891c4',
      "200": '#f066ab',
      "300": '#fa2993',
      "400": '#f11e87',
      "500": '#e10975',
      "600": '#d5076e',
      "700": '#a30554',
      "800": '#72043b',
      "900": '#36021c'
    },
    dark: {
      "10": '#100a0d',
      "50": '#36212b',
      "100": '#63314a',
      "200": '#c10663',
      "300": '#e50675',
      "400": '#f4067d',
      "500": '#f91589',
      "600": '#ee53a1',
      "700": '#f77eba',
      "800": '#faaed4',
      "900": '#fddded'
    }
  },
  lime: {
    light: {
      "light-lime": '#f3fac3',
      lime: '#d7e646'
    }
  },
  pink: {
    light: {
      "light-pink": '#ffdeee',
      pink: '#f7bada'
    }
  },
  alpha: {
    white: {
      "0": '#ffffff00',
      "8": '#ffffff14',
      "16": '#ffffff28',
      "24": '#ffffff3d',
      "40": '#ffffff66',
      "64": '#ffffffa3',
      "80": '#ffffffcc'
    },
    black: {
      "0": '#1a1a1a00',
      "8": '#1a1a1a14',
      "16": '#1a1a1a28',
      "24": '#1a1a1a3d',
      "40": '#1a1a1a66',
      "64": '#1a1a1aa3',
      "80": '#1a1a1acc'
    }
  },
  pretendard: 'pretendard',
  bold: 'bold',
  medium: 'medium',
  none: '0',
  state: {
    stateLayer: {
      "pressed-low": '{alpha.white.8}',
      "pressed-high": '{alpha.black.8}',
      focused: '{bw.white}'
    }
  },
  color: {
    icon: {
      base: {
        inverted: '{bw.dark.black}',
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.500}',
        white: '{bw.white}'
      },
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.light.10}'
      }
    },
    frame: {
      base: {
        high: '{naturalGray.dark.10}',
        low: '{naturalGray.dark.10}'
      }
    },
    background: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        "low-lever-2": '{naturalGray.dark.100}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}'
      }
    },
    container: {
      base: {
        low: '{naturalGray.dark.10}',
        "low-lever-1": '{naturalGray.dark.50}',
        high: '{naturalGray.dark.10}',
        "high-lever-1": '{naturalGray.dark.50}',
        higher: '{naturalGray.dark.100}',
        invertedBlack: '{naturalGray.dark.900}',
        invertedWhite: '{bw.dark.black}',
        white: '{bw.white}'
      },
      brand: {
        "primary-low": '{magenta.dark.50}',
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.300}',
        secondary: '{naturalGray.dark.200}'
      }
    },
    text: {
      base: {
        primary: '{naturalGray.dark.900}',
        secondary: '{naturalGray.dark.800}',
        tertiary: '{naturalGray.dark.700}',
        quaternary: '{naturalGray.dark.600}',
        white: '{bw.white}',
        "inverted-white": '{bw.dark.black}'
      },
      brand: {
        primary: '{magenta.dark.600}',
        "primary-high": '{magenta.dark.600}',
        "primary-higher": '{magenta.dark.500}',
        secondary: '{naturalGray.light.10}'
      }
    },
    border: {
      brand: {
        primary: '{magenta.dark.500}',
        "primary-high": '{magenta.dark.600}',
        secondary: '{naturalGray.dark.900}'
      },
      base: {
        primary: '{naturalGray.dark.300}',
        secondary: '{naturalGray.dark.300}',
        tertiary: '{naturalGray.dark.200}'
      }
    }
  },
  status: {
    container: {
      selected: '{naturalGray.dark.900}',
      disabled: '{naturalGray.dark.100}',
      positive: '{green.dark.50}',
      negative: '{red.dark.50}',
      informative: '{blue.dark.50}'
    },
    border: {
      selected: '{bw.white}',
      disabled: '{alpha.white.24}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    icon: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.white.40}',
      positive: '{green.dark.500}',
      negative: '{red.dark.500}',
      informative: '{blue.dark.600}'
    },
    text: {
      selected: '{bw.white}',
      disabled: '{alpha.white.16}',
      "disabled-white": '{alpha.black.40}',
      positive: '{green.dark.400}',
      negative: '{red.dark.600}',
      informative: '{blue.dark.600}'
    }
  },
  OS: {
    reverse: {
      "1": '{bw.dark.black}',
      "2": '{bw.white}'
    }
  },
  typeface: '{pretendard}',
  display: {
    large: '{36}',
    base: '{28}'
  },
  title: {
    large: '{28}',
    base: '{24}',
    small: '{20}',
    xSmall: '{18}'
  },
  body: {
    large: '{20}',
    base: '{18}',
    small: '{16}',
    xSmall: '{14}'
  },
  label: {
    xLarge: '{20}',
    large: '{18}',
    base: '{16}',
    small: '{14}',
    xSmall: '{12}',
    "height-none": '{none}'
  },
  layout: {
    gap: {
      "4": '4',
      "8": '8',
      "16": '16'
    },
    "inset-y": {
      "4": '4',
      "8": '8',
      "12": '12',
      "16": '16',
      "20": '20',
      "24": '24',
      "28": '28',
      "32": '32',
      "36": '36',
      "40": '40',
      none: '0'
    },
    "inset-x": {
      "16": '16',
      "20": '20',
      none: '0'
    }
  },
  component: {
    inset: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    },
    gap: {
      "2": '2',
      "4": '4',
      "6": '6',
      "8": '8',
      "10": '10',
      "12": '12',
      "14": '14',
      "16": '16',
      "18": '18',
      "20": '20',
      none: '0'
    }
  },
  width: {
    "1": '1',
    "2": '2'
  },
  radius: {
    none: '0',
    small: '4',
    medium: '8',
    large: '12',
    full: '9999'
  }
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// 테마 타입 정의
export type ThemeName = 'light-default-base' | 'light-default-easy' | 'light-condensed-base' | 'light-condensed-easy' | 'dark-default-base' | 'dark-default-easy' | 'dark-condensed-base' | 'dark-condensed-easy';

// 🎯 Semantic 토큰 우선 구조 (실제 사용자가 사용)
export const themeVars = {
  // Container 토큰 - 배경, 컨테이너 색상
  container: {
    brand: {
      primaryLow: 'var(--container-brand-primary-low)',
      primary: 'var(--container-brand-primary)',
      primaryHigh: 'var(--container-brand-primary-high)',
      secondary: 'var(--container-brand-secondary)'
    },
    base: {
      low: 'var(--container-base-low)',
      high: 'var(--container-base-high)',
      white: 'var(--container-base-white)'
    }
  },

  // Text 토큰 - 텍스트 색상
  text: {
    base: {
      primary: 'var(--text-base-primary)',
      secondary: 'var(--text-base-secondary)',
      tertiary: 'var(--text-base-tertiary)',
      white: 'var(--text-base-white)'
    },
    brand: {
      primary: 'var(--text-brand-primary)',
      primaryHigh: 'var(--text-brand-primary-high)',
      secondary: 'var(--text-brand-secondary)'
    }
  },

  // Background 토큰 - 배경 색상
  background: {
    base: {
      low: 'var(--background-base-low)',
      high: 'var(--background-base-high)'
    }
  },

  // Border 토큰 - 테두리 색상
  border: {
    brand: {
      primary: 'var(--border-brand-primary)',
      primaryHigh: 'var(--border-brand-primary-high)',
      secondary: 'var(--border-brand-secondary)'
    },
    base: {
      primary: 'var(--border-base-primary)',
      secondary: 'var(--border-base-secondary)'
    }
  },

  // Icon 토큰 - 아이콘 색상
  icon: {
    base: {
      primary: 'var(--icon-base-primary)',
      secondary: 'var(--icon-base-secondary)',
      white: 'var(--icon-base-white)'
    },
    brand: {
      primary: 'var(--icon-brand-primary)',
      primaryHigh: 'var(--icon-brand-primary-high)'
    }
  },

  // Typography 토큰 - 폰트 크기
  typography: {
    display: {
      large: 'var(--typography-display-large)',
      base: 'var(--typography-display-base)'
    },
    title: {
      large: 'var(--typography-title-large)',
      base: 'var(--typography-title-base)',
      small: 'var(--typography-title-small)'
    },
    body: {
      large: 'var(--typography-body-large)',
      base: 'var(--typography-body-base)',
      small: 'var(--typography-body-small)'
    }
  },

  // Layout 토큰 - 간격, 여백
  layout: {
    spacing: {
      gap4: 'var(--layout-gap-4)',
      gap8: 'var(--layout-gap-8)',
      gap16: 'var(--layout-gap-16)'
    },
    radius: {
      small: 'var(--layout-radius-small)',
      medium: 'var(--layout-radius-medium)',
      large: 'var(--layout-radius-large)'
    }
  }
};

// 🔧 고급 사용자용 - Primitive 직접 접근
export const primitives = {
  color: {
    magenta: {
      light: {
        300: 'var(--primitive-magenta-light-300)',
        500: 'var(--primitive-magenta-light-500)'
      }
    },
    bw: {
      light: { black: 'var(--primitive-bw-light-black)' },
      white: 'var(--primitive-bw-white)'
    }
  },
  size: {
    16: 'var(--primitive-size-16)',
    24: 'var(--primitive-size-24)'
  }
};

// 테마 컨텍스트
interface ThemeContextValue {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
  isDark: boolean;
  isCondensed: boolean;
  toggleColorMode: () => void;
  toggleFontStyle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// 🎯 통합 테마 매핑
const themeImplementations = {
  'light-default-base': lightdefaultbaseTheme,
  'light-default-easy': lightdefaulteasyTheme,
  'light-condensed-base': lightcondensedbaseTheme,
  'light-condensed-easy': lightcondensedeasyTheme,
  'dark-default-base': darkdefaultbaseTheme,
  'dark-default-easy': darkdefaulteasyTheme,
  'dark-condensed-base': darkcondensedbaseTheme,
  'dark-condensed-easy': darkcondensedeasyTheme
};

// 🚀 ThemeProvider 컴포넌트
export const ThemeProvider: React.FC<{
  defaultTheme?: ThemeName;
  children: ReactNode;
}> = ({ defaultTheme = 'light-default-base', children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);

  const isDark = currentTheme.includes('dark');
  const isCondensed = currentTheme.includes('condensed');
  const availableThemes: ThemeName[] = ['light-default-base', 'light-default-easy', 'light-condensed-base', 'light-condensed-easy', 'dark-default-base', 'dark-default-easy', 'dark-condensed-base', 'dark-condensed-easy'];

  const toggleColorMode = () => {
    const newColorMode = isDark ? 'light' : 'dark';
    const fontStyle = isCondensed ? 'condensed' : 'default';
    const newTheme = `${newColorMode}-${fontStyle}-base` as ThemeName;
    setCurrentTheme(newTheme);
  };

  const toggleFontStyle = () => {
    const colorMode = isDark ? 'dark' : 'light';
    const newFontStyle = isCondensed ? 'default' : 'condensed';
    const newTheme = `${colorMode}-${newFontStyle}-base` as ThemeName;
    setCurrentTheme(newTheme);
  };

  // 현재 테마의 CSS 변수 적용
  useEffect(() => {
    const root = document.documentElement;
    const themeData = themeImplementations[currentTheme] as any;

    // UDS Semantic 토큰을 CSS 변수로 매핑
    const cssVariables = {
      // Container 토큰들
      '--container-brand-primary-low': themeData?.container?.brand?.["primary-low"] || (isDark ? '#36021c' : '#fef1f7'),
      '--container-brand-primary': themeData?.container?.brand?.primary || (isDark ? '#f91589' : '#fa2993'),
      '--container-brand-primary-high': themeData?.container?.brand?.["primary-high"] || (isDark ? '#f4067d' : '#e10975'),
      '--container-brand-secondary': themeData?.container?.brand?.secondary || (isDark ? '#262626' : '#1a1a1a'),
      '--container-base-low': themeData?.container?.base?.low || (isDark ? '#0a0a0a' : '#fcfcfc'),
      '--container-base-high': themeData?.container?.base?.high || (isDark ? '#1f1f1f' : '#f2f2f2'),
      '--container-base-white': themeData?.container?.base?.white || '#ffffff',

      // Text 토큰들
      '--text-base-primary': themeData?.text?.base?.primary || (isDark ? '#fcfcfc' : '#1a1a1a'),
      '--text-base-secondary': themeData?.text?.base?.secondary || (isDark ? '#d1d1d1' : '#474747'),
      '--text-base-tertiary': themeData?.text?.base?.tertiary || (isDark ? '#adadad' : '#696969'),
      '--text-base-white': themeData?.text?.base?.white || '#ffffff',
      '--text-brand-primary': themeData?.text?.brand?.primary || (isDark ? '#f91589' : '#fa2993'),
      '--text-brand-primary-high': themeData?.text?.brand?.["primary-high"] || (isDark ? '#ee53a1' : '#e10975'),
      '--text-brand-secondary': themeData?.text?.brand?.secondary || (isDark ? '#262626' : '#1a1a1a'),

      // Background 토큰들
      '--background-base-low': themeData?.background?.base?.low || (isDark ? '#0a0a0a' : '#fcfcfc'),
      '--background-base-high': themeData?.background?.base?.high || (isDark ? '#1f1f1f' : '#f2f2f2'),

      // Border 토큰들
      '--border-brand-primary': themeData?.border?.brand?.primary || (isDark ? '#f91589' : '#fa2993'),
      '--border-brand-primary-high': themeData?.border?.brand?.["primary-high"] || (isDark ? '#ee53a1' : '#e10975'),
      '--border-brand-secondary': themeData?.border?.brand?.secondary || (isDark ? '#262626' : '#1a1a1a'),
      '--border-base-primary': themeData?.border?.base?.primary || (isDark ? '#fcfcfc' : '#1a1a1a'),
      '--border-base-secondary': themeData?.border?.base?.secondary || (isDark ? '#474747' : '#bdbdbd'),

      // Icon 토큰들
      '--icon-base-primary': themeData?.icon?.base?.primary || (isDark ? '#fcfcfc' : '#1a1a1a'),
      '--icon-base-secondary': themeData?.icon?.base?.secondary || (isDark ? '#d1d1d1' : '#969696'),
      '--icon-base-white': themeData?.icon?.base?.white || '#ffffff',
      '--icon-brand-primary': themeData?.icon?.brand?.primary || (isDark ? '#f91589' : '#fa2993'),
      '--icon-brand-primary-high': themeData?.icon?.brand?.["primary-high"] || (isDark ? '#ee53a1' : '#e10975'),

      // Typography 토큰들 (실제 UDS 토큰 값 사용)
      '--typography-display-large': isCondensed ? '32px' : '36px',
      '--typography-display-base': isCondensed ? '26px' : '28px',
      '--typography-title-large': isCondensed ? '20px' : '24px',
      '--typography-title-base': isCondensed ? '18px' : '20px',
      '--typography-title-small': isCondensed ? '16px' : '18px',
      '--typography-body-large': isCondensed ? '16px' : '18px',
      '--typography-body-base': isCondensed ? '14px' : '16px',
      '--typography-body-small': isCondensed ? '12px' : '14px',

      // Layout 토큰들 (condensed에서 더 타이트한 간격)
      '--layout-gap-4': '4px',
      '--layout-gap-8': isCondensed ? '6px' : '8px',
      '--layout-gap-16': isCondensed ? '12px' : '16px',
      '--layout-radius-small': '4px',
      '--layout-radius-medium': '8px',
      '--layout-radius-large': '12px',

      // Primitive 토큰들 (고급 사용자용)
      '--primitive-magenta-light-300': themeData?.magenta?.light?.["300"] || '#fa2993',
      '--primitive-magenta-light-500': themeData?.magenta?.light?.["500"] || '#e10975',
      '--primitive-bw-light-black': themeData?.bw?.light?.black || '#1a1a1a',
      '--primitive-bw-white': themeData?.bw?.white || '#ffffff',
      '--primitive-size-16': themeData?.["16"] || '16',
      '--primitive-size-24': themeData?.["24"] || '24',
    };

    // CSS 변수 적용
    Object.entries(cssVariables).forEach(([key, value]) => {
      if (value) root.style.setProperty(key, value);
    });

    console.log('🎨 UDS Theme Applied:', currentTheme);
  }, [currentTheme, isDark, isCondensed]);

  const contextValue: ThemeContextValue = {
    currentTheme,
    setTheme: setCurrentTheme,
    availableThemes,
    isDark,
    isCondensed,
    toggleColorMode,
    toggleFontStyle
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// 🎯 useTheme 훅
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

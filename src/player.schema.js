import { defaultFont, fontOptions as googleFontOptions } from './functions/GoogleFonts';
import { fontOptions as localFontOptions } from './functions/LocalFonts';

const playerSchema = {
  skin: {
    type: 'select',
    default: 'default',
    values: [{
      default: true,
      name: 'Default',
      value: 'default'
    }, {
      default: false,
      name: 'Alternative',
      value: 'alternative'
    }, {
      default: false,
      name: 'Fully',
      value: 'full'
    }, {
      default: false,
      name: 'Card (Vertical)',
      value: 'vertical'
    }, {
      default: false,
      name: 'Card (Album Art)',
      value: 'card'
    }, {
      default: false,
      name: 'Compact',
      value: 'compact'
    }, {
      default: false,
      name: 'Ultra Compact',
      value: 'compact-ultra'
    }],
    ui: {
      label: 'Player Skin',
      category: 'Appearance'
    }
  },
  fontName: {
    type: 'select-with-search',
    default: defaultFont,
    get values() {
      return [
        ...googleFontOptions,
        ...localFontOptions.filter(localFont =>
          !googleFontOptions.some(
            googleFont => googleFont.value === localFont.value
          )
        )
      ]
    },
    ui: {
      label: 'Font name',
      get disclaimer() {
        return `Using <a href="https://fonts.google.com" target="_blank" rel="noopener noreferrer">Google Fonts</a>${localFontOptions.length > 0 ? ' and PC fonts.' : '. <a href="#" onclick="window.handleLoadLocalFonts(); return false;">Detect PC fonts</a>.'}`
      },
      category: 'Appearance'
    }
  },
  musicTimesAlign: {
    type: 'select',
    default: 'default',
    values: [{
      default: true,
      name: 'Between (default)',
      value: 'default'
    }, {
      default: false,
      name: 'Align Left',
      value: 'left'
    }, {
      default: false,
      name: 'Align Center',
      value: 'center'
    }, {
      default: false,
      name: 'Align Right',
      value: 'right'
    }],
    ui: {
      label: 'Music times align',
      category: 'Appearance'
    }
  },
  equalizer: {
    type: 'number',
    default: 0,
    max: 40,
    min: 0,
    ui: {
      label: 'Show Waves',
      disclaimer: 'Not compatible with compact skin',
      category: 'Appearance'
    }
  },
  showVinyl: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Replace album art with vinyl',
      disclaimer: 'Not compatible with compact skin',
      category: 'Appearance'
    }
  },
  animatedAlbumArt: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Show album art animated',
      disclaimer: 'Only if avalable. Not compatible with compact skin',
      category: 'Appearance'
    }
  },
  notRollVinyl: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Vinyl always stopped',
      category: 'Appearance'
    }
  },
  reverse: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Swap album art (or vinyl) position',
      disclaimer: 'Not compatible with compact and album art skin',
      category: 'Appearance'
    }
  },
  squareBorder: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Square Layout',
      category: 'Appearance'
    }
  },
  showBarPointer: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Show pointer on progress bar',
      disclaimer: 'Not compatible with compact and album art skin',
      category: 'Appearance'
    }
  },
  hideProgressBar: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Hide progress bar',
      category: 'Appearance'
    }
  },
  removeMusicTimes: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Remove music times',
      category: 'Appearance'
    }
  },
  removeDropShadow: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Remove drop shadow',
      disclaimer: 'Not compatible with transparent theme',
      category: 'Appearance'
    }
  },
  removeAlbumArt: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Remove music album art',
      disclaimer: 'Not compatible with compact and album art skin',
      category: 'Appearance'
    }
  },
  theme: {
    type: 'select',
    default: 'default',
    values: [{
      default: true,
      name: 'Default',
      value: 'default'
    }, {
      default: false,
      name: 'Dark Theme',
      value: 'dark'
    }, {
      default: false,
      name: 'Light Theme',
      value: 'light'
    }, {
      default: false,
      name: 'Vibrant (Default)',
      value: 'vibrant-default'
    }, {
      default: false,
      name: 'Vibrant (Light)',
      value: 'vibrant-light'
    }, {
      default: false,
      name: 'Vibrant (Dark)',
      value: 'vibrant-dark'
    }, {
      default: false,
      name: 'Transparent',
      value: 'transparent'
    }],
    ui: {
      label: 'Player Theme',
      category: 'Theme'
    }
  },
  textColor: {
    type: 'select',
    default: 'default',
    values: [{
      default: true,
      name: 'Light (default)',
      value: 'default'
    }, {
      default: false,
      name: 'Dark',
      value: 'dark'
    }],
    ui: {
      label: 'Text color',
      disclaimer: 'Only compatible with transparent theme',
      category: 'Theme'
    }
  },
  timeMode: {
    type: 'select',
    default: 'default',
    values: [{
      default: true,
      name: 'Total (default)',
      value: 'default'
    }, {
      default: false,
      name: 'Remaining',
      value: 'remaining'
    }],
    ui: {
      label: 'Music time mode',
      disclaimer: 'Not compatible with compact skin',
      category: 'Theme'
    }
  },
  musicInfosAlign: {
    type: 'select',
    default: 'left',
    values: [{
      default: true,
      name: 'Align Left (default)',
      value: 'left'
    }, {
      default: false,
      name: 'Align Center',
      value: 'center'
    }, {
      default: false,
      name: 'Align Right',
      value: 'right'
    }],
    ui: {
      label: 'Music infos align',
      category: 'Theme'
    }
  },
  albumArtNoBlur: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Remove the blur on default theme',
      category: 'Theme'
    }
  },
  removeContent: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Remove all content',
      disclaimer: 'Except album art/vinyl;\nNot compatible with compact skin',
      category: 'Theme'
    }
  },
  swapProgressBar: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Swap Progress bar and wave positions',
      disclaimer: 'Progress bar aside/between with music times',
      category: 'Theme'
    }
  },
  invertInfos: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Swap music infos',
      category: 'Theme'
    }
  },
  invertContent: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Invert content',
      disclaimer: 'Not include album art and not compatible with compact skin',
      category: 'Theme'
    }
  },
  invertFooterContent: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Invert features order',
      disclaimer: 'This invert progress bar, waves and music times order',
      category: 'Theme'
    }
  },
  showPlatformIcon: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Show platform logo',
      category: 'Theme'
    }
  },
  neverSleep: {
    type: 'boolean',
    default: false,
    ui: {
      label: 'Never hide (Sleep)',
      category: 'General'
    }
  },
  sleepAfter: {
    type: 'number',
    default: 10,
    max: 60,
    min: 6,
    ui: {
      label: 'Hide after (Sleep)',
      category: 'General'
    }
  },
  css: {
    type: 'text',
    size: 36,
    default: '',
    ui: {
      label: 'Custom CSS',
      category: 'Advanced'
    }
  },
  host: {
    type: 'text',
    default: '127.0.0.1',
    ui: {
      label: 'IP Address',
      // disabled: true,
      disclaimer: 'Bridge websocket server address',
      category: 'Websocket Connection'
    }
  },
  port: {
    type: 'text',
    default: '1997',
    ui: {
      label: 'IP Port',
      // disabled: true,
      disclaimer: 'Bridge websocket server port',
      category: 'Websocket Connection'
    }
  }
};

export const defaultPlayerOptions = Object.fromEntries(
  Object.entries(playerSchema).map(([key, option]) => [
    key,
    option.default
  ])
);

export default playerSchema;

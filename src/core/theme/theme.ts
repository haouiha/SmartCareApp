export const theme = {
  opacity: {
    button: 0.8,
    card: 0.7,
  },
  colors: {
    primary: '#0F62FE',
    primaryLight: '#A8C7FA',
    danger: '#D93025',
    screenBg: '#F5F6F8',
    surface: '#FFFFFF',
    text: '#202124',
    textMuted: '#5F6368',
    textBody: '#3C4043',
    label: '#9AA0A6',
    border: '#DADCE0',
    cardBorder: '#ECECEC',
    badgeBg: '#E8F0FE',
    placeholder: '#9AA0A6',
  },
} as const;

export type AppTheme = typeof theme;

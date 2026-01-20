import { createTheme } from '@mui/material/styles';
import { theme } from './theme';

/**
 * Material-UI Theme Configuration
 * Extends our custom theme to work with MUI components
 */

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: theme.colors.primary.main,
      light: theme.colors.primary.light,
      dark: theme.colors.primary.dark,
      contrastText: theme.colors.primary.contrastText,
    },
    secondary: {
      main: theme.colors.secondary.main,
      light: theme.colors.secondary.light,
      dark: theme.colors.secondary.dark,
      contrastText: theme.colors.secondary.contrastText,
    },
    error: {
      main: theme.colors.error.main,
      light: theme.colors.error.light,
      dark: theme.colors.error.dark,
    },
    warning: {
      main: theme.colors.warning.main,
      light: theme.colors.warning.light,
      dark: theme.colors.warning.dark,
    },
    info: {
      main: theme.colors.info.main,
      light: theme.colors.info.light,
      dark: theme.colors.info.dark,
    },
    success: {
      main: theme.colors.success.main,
      light: theme.colors.success.light,
      dark: theme.colors.success.dark,
    },
    grey: theme.colors.grey,
    background: {
      default: theme.colors.background.default,
      paper: theme.colors.background.paper,
    },
    text: {
      primary: theme.colors.text.primary,
      secondary: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
    },
  },
  typography: {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: 14,
    fontWeightLight: theme.typography.fontWeight.light,
    fontWeightRegular: theme.typography.fontWeight.regular,
    fontWeightMedium: theme.typography.fontWeight.medium,
    fontWeightBold: theme.typography.fontWeight.bold,
    h1: {
      fontSize: theme.typography.fontSize['4xl'],
      fontWeight: theme.typography.fontWeight.bold,
      lineHeight: theme.typography.lineHeight.tight,
    },
    h2: {
      fontSize: theme.typography.fontSize['3xl'],
      fontWeight: theme.typography.fontWeight.bold,
      lineHeight: theme.typography.lineHeight.tight,
    },
    h3: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: theme.typography.fontWeight.semibold,
      lineHeight: theme.typography.lineHeight.tight,
    },
    h4: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      lineHeight: theme.typography.lineHeight.normal,
    },
    h5: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.medium,
      lineHeight: theme.typography.lineHeight.normal,
    },
    h6: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: theme.typography.fontWeight.medium,
      lineHeight: theme.typography.lineHeight.normal,
    },
    body1: {
      fontSize: theme.typography.fontSize.base,
      lineHeight: theme.typography.lineHeight.normal,
    },
    body2: {
      fontSize: theme.typography.fontSize.sm,
      lineHeight: theme.typography.lineHeight.normal,
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    theme.shadows.sm,
    theme.shadows.base,
    theme.shadows.md,
    theme.shadows.lg,
    theme.shadows.xl,
    theme.shadows['2xl'],
    ...Array(18).fill(theme.shadows.xl),
  ],
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: theme.borderRadius.base,
          fontWeight: theme.typography.fontWeight.medium,
          padding: `${theme.spacing[2]} ${theme.spacing[4]}`,
        },
        contained: {
          boxShadow: theme.shadows.sm,
          '&:hover': {
            boxShadow: theme.shadows.md,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
          boxShadow: theme.shadows.base,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: theme.shadows.lg,
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: theme.borderRadius.base,
        },
        elevation1: {
          boxShadow: theme.shadows.sm,
        },
        elevation2: {
          boxShadow: theme.shadows.base,
        },
        elevation3: {
          boxShadow: theme.shadows.md,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: theme.shadows.sm,
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: `${theme.layout.headerHeight} !important`,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
          boxShadow: theme.shadows.lg,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.borderRadius.base,
        },
      },
    },
  },
});

export default muiTheme;

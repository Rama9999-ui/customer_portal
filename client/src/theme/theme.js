/**
 * Professional Enterprise Theme - Sapiens Design Language
 * Clean, sophisticated, and enterprise-grade design system
 * Based on Sapiens.com design patterns
 */

export const theme = {
  // Professional Color Palette - Sapiens Inspired
  colors: {
    // Primary Colors - Sapiens Blue Theme
    primary: {
      main: '#00287b',      // Sapiens dark blue
      light: '#0693e3',      // Sapiens bright blue
      dark: '#001a5c',       // Darker blue for hover states
      contrastText: '#ffffff',
    },
    // Secondary Colors - Sophisticated Grays
    secondary: {
      main: '#64748b',       // Professional slate gray
      light: '#94a3b8',      // Light gray
      dark: '#475569',       // Dark gray
      contrastText: '#ffffff',
    },
    // Status Colors - Professional and Subtle
    success: {
      main: '#059669',       // Professional green
      light: '#10b981',      // Light green
      dark: '#047857',       // Dark green
      bg: '#f0fdf4',         // Very light green background
    },
    warning: {
      main: '#d97706',       // Professional orange
      light: '#f59e0b',      // Light orange
      dark: '#b45309',       // Dark orange
      bg: '#fffbeb',         // Very light orange background
    },
    error: {
      main: '#dc2626',       // Professional red
      light: '#ef4444',      // Light red
      dark: '#b91c1c',       // Dark red
      bg: '#fef2f2',         // Very light red background
    },
    info: {
      main: '#0284c7',       // Professional info blue
      light: '#0ea5e9',      // Light info blue
      dark: '#0369a1',       // Dark info blue
      bg: '#f0f9ff',         // Very light blue background
    },
    // Neutral Colors - Professional Grays
    grey: {
      50: '#f8fafc',         // Very light gray
      100: '#f1f5f9',       // Light gray
      200: '#e2e8f0',       // Border gray
      300: '#cbd5e1',       // Medium light gray
      400: '#94a3b8',       // Medium gray
      500: '#64748b',       // Base gray
      600: '#475569',       // Dark gray
      700: '#334155',       // Darker gray
      800: '#1e293b',       // Very dark gray
      900: '#0f172a',       // Almost black
    },
    // Background Colors - Sapiens Inspired
    background: {
      default: '#f8fafc',   // Very light gray background
      paper: '#ffffff',      // Pure white for cards
      dark: '#0f172a',       // Dark background
      sidebar: '#00287b',    // Sapiens blue sidebar
      header: '#ffffff',    // Clean white header
      lightBlue: '#e0f0fd',  // Sapiens light blue background
    },
    // Text Colors - Professional Hierarchy
    text: {
      primary: '#0f172a',   // Almost black for primary text
      secondary: '#64748b',  // Professional gray for secondary text
      disabled: '#94a3b8',   // Light gray for disabled text
      white: '#ffffff',     // White text
    },
    // Module-specific Colors
    modules: {
      spaces: '#00287b',     // Sapiens dark blue
      pages: '#0693e3',      // Sapiens light blue  
      documents: '#10b981',  // Green
      kpi: '#0693e3',        // Light blue
      audit: '#7c3aed',      // Purple
      backup: '#059669',     // Green
      sla: '#dc2626',        // Red
    },
    // Standard Status Colors
    status: {
      blue: '#00287b',      // Sapiens dark blue
      lightBlue: '#0693e3', // Sapiens light blue
      cyan: '#06b6d4',      // Cyan blue
      green: '#10b981',     // Green  
      red: '#ef4444',       // Red
      orange: '#f59e0b',    // Orange (for warnings only)
      gray: '#64748b',      // Gray (for neutral)
      purple: '#7c3aed',    // Purple
    },
  },

  // Professional Typography - Clean and Readable
  typography: {
    fontFamily: {
      primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
      monospace: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    },
    fontSize: {
      xs: '0.75rem',        // 12px
      sm: '0.875rem',       // 14px
      base: '1rem',         // 16px
      lg: '1.125rem',       // 18px
      xl: '1.25rem',        // 20px
      '2xl': '1.5rem',      // 24px
      '3xl': '1.875rem',    // 30px
      '4xl': '2.25rem',     // 36px
      '5xl': '3rem',        // 48px
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // Professional Spacing System (based on 8px grid)
  spacing: {
    0: '0',
    1: '0.25rem',          // 4px
    2: '0.5rem',           // 8px
    3: '0.75rem',          // 12px
    4: '1rem',             // 16px
    5: '1.25rem',          // 20px
    6: '1.5rem',           // 24px
    8: '2rem',             // 32px
    10: '2.5rem',          // 40px
    12: '3rem',            // 48px
    16: '4rem',            // 64px
    20: '5rem',            // 80px
    24: '6rem',            // 96px
    32: '8rem',            // 128px
  },

  // Professional Border Radius - Subtle and Clean
  borderRadius: {
    none: '0',
    sm: '0.25rem',         // 4px
    base: '0.375rem',      // 6px
    md: '0.5rem',          // 8px
    lg: '0.75rem',         // 12px
    xl: '1rem',            // 16px
    '2xl': '1.5rem',       // 24px
    full: '9999px',
  },

  // Professional Shadows - Subtle and Clean
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    none: 'none',
  },

  // Professional Breakpoints
  breakpoints: {
    xs: '0px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Professional Z-Index Layers
  zIndex: {
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500,
  },

  // Professional Transitions
  transitions: {
    duration: {
      shortest: '150ms',
      short: '200ms',
      standard: '300ms',
      complex: '375ms',
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },

  // Professional Layout Constants
  layout: {
    sidebarWidth: '280px',
    sidebarCollapsedWidth: '64px',
    headerHeight: '64px',
    footerHeight: '48px',
    maxContentWidth: '1440px',
  },
};

export default theme;

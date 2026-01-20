import { GlobalStyles as MuiGlobalStyles } from '@mui/material';
import { theme } from './theme';

/**
 * Global CSS Styles
 * Applied across the entire application
 */

const GlobalStyles = () => (
  <MuiGlobalStyles
    styles={{
      '*': {
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
      },
      html: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
      body: {
        fontFamily: theme.typography.fontFamily.primary,
        fontSize: theme.typography.fontSize.base,
        lineHeight: theme.typography.lineHeight.normal,
        color: theme.colors.text.primary,
        backgroundColor: theme.colors.background.default,
        backgroundImage: 'linear-gradient(135deg, #f8fafc 0%, #e0f0fd 100%)',
        minHeight: '100vh',
        overflow: 'auto !important',
        paddingRight: '0 !important',
        margin: '0 !important',
      },
      '#root': {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      },
      a: {
        textDecoration: 'none',
        color: 'inherit',
      },
      '::-webkit-scrollbar': {
        width: '8px',
        height: '8px',
      },
      '::-webkit-scrollbar-track': {
        background: theme.colors.grey[100],
      },
      '::-webkit-scrollbar-thumb': {
        background: theme.colors.grey[400],
        borderRadius: theme.borderRadius.full,
        '&:hover': {
          background: theme.colors.grey[500],
        },
      },
      // TipTap Editor Styles
      '.ProseMirror': {
        outline: 'none',
        minHeight: '300px',
        padding: theme.spacing[4],
        '& p': {
          margin: '0 0 1em 0',
        },
        '& h1, & h2, & h3, & h4, & h5, & h6': {
          margin: '1.5em 0 0.5em 0',
          fontWeight: 600,
        },
        '& h1': { fontSize: '2em' },
        '& h2': { fontSize: '1.5em' },
        '& h3': { fontSize: '1.25em' },
        '& ul, & ol': {
          padding: '0 0 0 1.5em',
          margin: '0 0 1em 0',
        },
        '& li': {
          margin: '0.25em 0',
        },
        '& blockquote': {
          borderLeft: `4px solid ${theme.colors.grey[300]}`,
          margin: '1em 0',
          padding: '0.5em 0 0.5em 1em',
          color: theme.colors.text.secondary,
        },
        '& code': {
          backgroundColor: theme.colors.grey[100],
          padding: '0.2em 0.4em',
          borderRadius: '4px',
          fontFamily: theme.typography.fontFamily.monospace,
          fontSize: '0.9em',
        },
        '& pre': {
          backgroundColor: theme.colors.grey[900],
          color: theme.colors.grey[100],
          padding: '1em',
          borderRadius: '8px',
          overflow: 'auto',
          '& code': {
            backgroundColor: 'transparent',
            padding: 0,
            color: 'inherit',
          },
        },
        '& table': {
          borderCollapse: 'collapse',
          width: '100%',
          margin: '1em 0',
        },
        '& th, & td': {
          border: `1px solid ${theme.colors.grey[300]}`,
          padding: '0.5em 1em',
          textAlign: 'left',
        },
        '& th': {
          backgroundColor: theme.colors.grey[100],
          fontWeight: 600,
        },
        '& img': {
          maxWidth: '100%',
          height: 'auto',
          borderRadius: '8px',
        },
        '& a': {
          color: theme.colors.primary.main,
          textDecoration: 'underline',
          '&:hover': {
            color: theme.colors.primary.dark,
          },
        },
        '& hr': {
          border: 'none',
          borderTop: `2px solid ${theme.colors.grey[200]}`,
          margin: '2em 0',
        },
        '& .task-list': {
          listStyle: 'none',
          padding: 0,
        },
        '& .task-item': {
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.5em',
          '& input[type="checkbox"]': {
            marginTop: '0.3em',
          },
        },
      },
      '.ProseMirror-focused': {
        outline: 'none',
      },
      '.ProseMirror p.is-editor-empty:first-child::before': {
        content: 'attr(data-placeholder)',
        float: 'left',
        color: theme.colors.text.disabled,
        pointerEvents: 'none',
        height: 0,
      },
    }}
  />
);

export default GlobalStyles;

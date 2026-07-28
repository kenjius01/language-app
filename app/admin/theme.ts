import type { ThemeOptions } from '@mui/material/styles';

const typography = {
  fontFamily: 'var(--font-sans), system-ui, sans-serif',
  h1: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  h2: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  h3: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  h4: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  h5: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  h6: { fontFamily: 'var(--font-heading), serif', fontWeight: 750 },
  button: { fontWeight: 700, textTransform: 'none' as const },
};

const components: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: { root: { borderRadius: 12, minHeight: 40, paddingInline: 18 } },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        border: '1px solid',
        borderColor: 'var(--admin-border)',
        borderRadius: 20,
        boxShadow: '0 18px 50px -34px rgba(15, 23, 42, .45)',
      },
    },
  },
  MuiPaper: {
    styleOverrides: { root: { backgroundImage: 'none' } },
  },
  MuiTextField: {
    defaultProps: { variant: 'outlined', size: 'small' },
  },
  MuiOutlinedInput: {
    styleOverrides: { root: { borderRadius: 12 } },
  },
  MuiChip: {
    styleOverrides: { root: { borderRadius: 9, fontWeight: 700 } },
  },
  MuiTableCell: {
    styleOverrides: {
      head: { fontSize: 12, fontWeight: 800, letterSpacing: '.04em', textTransform: 'uppercase' },
      root: { borderColor: 'var(--admin-border)' },
    },
  },
  RaLayout: {
    styleOverrides: {
      root: { '--admin-border': 'rgba(148, 163, 184, .22)' },
      content: { padding: 0 },
    },
  },
  RaSidebar: {
    styleOverrides: {
      fixed: { borderRight: '1px solid var(--admin-border)' },
      paper: { borderRight: '1px solid var(--admin-border)' },
    },
  },
  RaMenuItemLink: {
    styleOverrides: {
      root: { borderRadius: 12, margin: '4px 10px', minHeight: 44 },
      active: { fontWeight: 800 },
    },
  },
  RaList: {
    styleOverrides: { root: { padding: 'clamp(16px, 3vw, 32px)' } },
  },
  RaCreate: {
    styleOverrides: { root: { padding: 'clamp(16px, 3vw, 32px)' } },
  },
  RaEdit: {
    styleOverrides: { root: { padding: 'clamp(16px, 3vw, 32px)' } },
  },
  RaSimpleForm: {
    styleOverrides: {
      root: {
        gap: 8,
        padding: 'clamp(20px, 3vw, 32px)',
        '& .MuiFormControl-root': { maxWidth: 720, width: '100%' },
      },
    },
  },
  RaDatagrid: {
    styleOverrides: {
      root: {
        '& .RaDatagrid-row': { transition: 'background-color .16s ease' },
        '& .RaDatagrid-clickableRow:hover': { backgroundColor: 'rgba(14, 165, 233, .06)' },
      },
    },
  },
};

export const adminLightTheme: ThemeOptions = {
  cssVariables: true,
  shape: { borderRadius: 16 },
  typography,
  palette: {
    mode: 'light',
    primary: { main: '#0284c7', light: '#38bdf8', dark: '#075985' },
    secondary: { main: '#16a34a' },
    background: { default: '#f7fafc', paper: '#ffffff' },
    text: { primary: '#172033', secondary: '#64748b' },
  },
  components,
};

export const adminDarkTheme: ThemeOptions = {
  cssVariables: true,
  shape: { borderRadius: 16 },
  typography,
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8', light: '#7dd3fc', dark: '#0284c7' },
    secondary: { main: '#4ade80' },
    background: { default: '#111827', paper: '#182235' },
    text: { primary: '#f1f5f9', secondary: '#94a3b8' },
  },
  components,
};

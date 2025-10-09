import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      light: 'green',
      main: '#3f50b5',
      dark: '#002884',
      contrastText: '#fff',
    },
    secondary: {
      light: '#ff7961',
      main: '#f44336',
      dark: '#ba000d',
      contrastText: '#000',
    },
    success: {
      light: '#81c784',
      main: '#4caf50',   // ✅ added main
      dark: '#388e3c',
    },
    error: {
      light: '#ef5350',
      main: '#f44336',   // ✅ added main
      dark: '#c62828',
    },
  },
});

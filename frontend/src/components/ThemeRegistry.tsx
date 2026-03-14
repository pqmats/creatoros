"use client";

import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { createContext, useContext, useEffect, useState, useMemo } from "react";

const ColorModeContext = createContext({ toggleColorMode: () => {} });

export function useColorMode() {
  return useContext(ColorModeContext);
}

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Sync with HTML class (from page.tsx useTheme)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const isDark = document.documentElement.classList.contains('dark');
          setMode(isDark ? 'dark' : 'light');
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    
    // Initial check
    const isDark = document.documentElement.classList.contains('dark');
    setMode(isDark ? 'dark' : 'light');

    return () => observer.disconnect();
  }, []);

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#6750A4' : '#D0BCFF',
        contrastText: mode === 'light' ? '#FFFFFF' : '#381E72',
      },
      secondary: {
        main: mode === 'light' ? '#625B71' : '#CCC2DC',
      },
      error: {
        main: '#B3261E',
      },
      background: {
        default: mode === 'light' ? '#FFFBFE' : '#10131C',
        paper: mode === 'light' ? '#F5F5F5' : '#1C1B1F',
      },
      text: {
        primary: mode === 'light' ? '#1C1B1F' : '#E6E1E5',
        secondary: mode === 'light' ? '#49454F' : '#CAC4D0',
      },
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: 'var(--font-sans), system-ui, -apple-system, sans-serif',
      h1: { fontWeight: 900 },
      h2: { fontWeight: 900 },
      h3: { fontWeight: 900 },
      h4: { fontWeight: 900 },
      h5: { fontWeight: 900 },
      h6: { fontWeight: 900 },
      button: {
        textTransform: 'none',
        fontWeight: 700,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '10px 24px',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: '0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(0,0,0,0.1)',
            backgroundImage: 'none',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    }
  }), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

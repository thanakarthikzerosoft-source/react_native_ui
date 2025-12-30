import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

export interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  accent: string;
  error: string;
  border: string;
  shadow: string;
  card: string;
  inputBackground: string;
  placeholder: string;
}

export const lightTheme: ThemeColors = {
  background: '#f8f9fb',
  surface: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#666666',
  primary: '#007AFF',
  accent: '#007AFF',
  error: '#ff3b30',
  border: '#e5e5e5',
  shadow: '#000000',
  card: '#ffffff',
  inputBackground: '#f5f5f5',
  placeholder: '#999999',
};

export const darkTheme: ThemeColors = {
  background: '#121212',
  surface: '#1e1e1e',
  text: '#ffffff',
  textSecondary: '#b3b3b3',
  primary: '#0A84FF',
  accent: '#0A84FF',
  error: '#ff453a',
  border: '#333333',
  shadow: '#000000',
  card: '#2c2c2c',
  inputBackground: '#333333',
  placeholder: '#888888',
};

interface ThemeContextType {
  theme: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (scheme: ColorSchemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [theme, setThemeState] = useState(lightTheme);

  useEffect(() => {
    // Use system preference initially
    const colorScheme = Appearance.getColorScheme();
    const isDarkMode = colorScheme === 'dark';
    setIsDark(isDarkMode);
    setThemeState(isDarkMode ? darkTheme : lightTheme);

    // Listen for system theme changes
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      const isDarkMode = colorScheme === 'dark';
      setIsDark(isDarkMode);
      setThemeState(isDarkMode ? darkTheme : lightTheme);
    });

    return () => subscription?.remove();
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    setThemeState(newIsDark ? darkTheme : lightTheme);
  };

  const setTheme = (scheme: ColorSchemeName) => {
    const isDarkMode = scheme === 'dark';
    setIsDark(isDarkMode);
    setThemeState(isDarkMode ? darkTheme : lightTheme);
  };

  const value: ThemeContextType = {
    theme,
    isDark,
    toggleTheme,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

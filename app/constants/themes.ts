import { Colors } from './colors';
import { DefaultTheme, DarkTheme } from '@react-navigation/native';

export const lightTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.white,
    card: Colors.lightGray,
    text: Colors.darkGray,
    border: Colors.lightGray,
    notification: Colors.primary,
  },
};

export const darkTheme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: Colors.primary,
    background: Colors.darkGray,
    card: Colors.gray,
    text: Colors.white,
    border: Colors.gray,
    notification: Colors.primary,
  },
};

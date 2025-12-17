import { Stack } from "expo-router";
import { useSettings } from "./context/SettingsContext";
import { ThemeProvider } from "@react-navigation/native";
import { lightTheme, darkTheme } from "./constants/themes";
import { StatusBar } from "expo-status-bar";

export default function ThemedStack() {
  const { settings } = useSettings();
  const theme = settings.theme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={settings.theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.text,
          headerShown: false,
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}

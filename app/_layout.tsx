import { SettingsProvider } from "./context/SettingsContext";
import { AuthProvider } from "./context/AuthContext";
import ThemedStack from "./ThemedStack";

export default function RootLayout() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <ThemedStack />
      </SettingsProvider>
    </AuthProvider>
  );
}

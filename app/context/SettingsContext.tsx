import React, { createContext, useContext, useState, ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';

export type SettingsState = {
  theme: ThemeMode;
  diet: string;
  allergens: string[];
  servings: number;
  cuisines: string[];
};

type SettingsContextValue = {
  settings: SettingsState;
  setSettings: (next: Partial<SettingsState>) => void;
};

const defaultState: SettingsState = {
  theme: 'light',
  diet: 'None',
  allergens: [],
  servings: 4,
  cuisines: ['Filipino', 'Mexican'],
};

const SettingsContext = createContext<SettingsContextValue>({
  settings: defaultState,
  setSettings: () => {},
});

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, updateSettings] = useState<SettingsState>(defaultState);

  const setSettings = (next: Partial<SettingsState>) => {
    updateSettings((prev) => ({ ...prev, ...next }));
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);




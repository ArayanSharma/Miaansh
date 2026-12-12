import { createContext, useContext } from "react";

export const SettingsContext = createContext(undefined);
export const useSettings = () => useContext(SettingsContext);

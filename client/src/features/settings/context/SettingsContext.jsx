import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getSettings } from "../api/settingApi";
import { SettingsContext } from "../hooks/useSettings";

export default function SettingsProvider({ children }) {
  const { data } = usePublicResource(getSettings);
  return <SettingsContext.Provider value={data}>{children}</SettingsContext.Provider>;
}

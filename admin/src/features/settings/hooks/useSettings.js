import { useFetch } from "@/shared/hooks/useFetch";
import { settingsApi } from "../api/settingsApi";

export function useSettings() {
  const { data, loading, error, refetch, updateData } = useFetch(settingsApi.getAll);

  async function saveGroup(group, values) {
    const saved = await settingsApi.updateGroup(group, values);
    updateData(current => ({ ...current, [group]: saved }));
    return saved;
  }

  return { settings: data, loading, error, refetch, saveGroup };
}

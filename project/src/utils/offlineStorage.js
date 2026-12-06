import AsyncStorage from "@react-native-async-storage/async-storage";
import { GUIDES } from "../data/staticData";

const STORAGE_KEY = "roadmate_saved_guide_ids";

export async function getSavedGuideIds() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
    const defaultIds = GUIDES.filter((g) => g.savedOffline).map((g) => g.id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultIds));
    return defaultIds;
  } catch {
    return GUIDES.filter((g) => g.savedOffline).map((g) => g.id);
  }
}

export async function toggleSavedGuideId(guideId) {
  const current = await getSavedGuideIds();
  const exists = current.includes(guideId);
  const updated = exists
    ? current.filter((id) => id !== guideId)
    : [...current, guideId];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

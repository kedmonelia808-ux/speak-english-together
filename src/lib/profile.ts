import { useEffect, useState } from "react";

import { findLanguage, type LanguageCode } from "./lessons";

export type Profile = { name: string; language: LanguageCode };

const KEY = "hello-english-profile";

export function loadProfile(): Profile | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    const name = record["name"];
    const language = findLanguage(typeof record["language"] === "string" ? record["language"] : undefined);
    if (typeof name !== "string" || !name.trim() || !language) return null;
    return { name, language: language.code };
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile): void {
  window.localStorage.setItem(KEY, JSON.stringify(profile));
}

/** Reads the saved learner after the page loads in the browser. */
export function useProfile(): { profile: Profile | null; ready: boolean } {
  const [state, setState] = useState<{ profile: Profile | null; ready: boolean }>({
    profile: null,
    ready: false,
  });
  useEffect(() => {
    setState({ profile: loadProfile(), ready: true });
  }, []);
  return state;
}

"use client";

import { LANGUAGES, type Language } from "@/lib/language";
import { setLanguage } from "@/lib/useLanguage";
import { messages } from "./messages";
import { Segmented } from "./segmented";

const NATIVE: Record<Language, string> = { ru: "Русский", en: "English" };

/** Подпись для диктора начинается с видимой, иначе голосом кнопку не нажать. */
export function LanguageSwitch({ language }: { language: Language }) {
  return (
    <Segmented
      label={messages[language].language}
      options={LANGUAGES.map((option) => ({
        value: option,
        text: option.toUpperCase(),
        lang: option,
        spoken: `${option.toUpperCase()} ${NATIVE[option]}`,
      }))}
      value={language}
      onChange={setLanguage}
    />
  );
}

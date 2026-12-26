"use client";

import { LANGUAGES, type Language } from "@/lib/language";
import { setLanguage } from "@/lib/useLanguage";
import { messages } from "./messages";

const NATIVE: Record<Language, string> = { ru: "Русский", en: "English" };

/** Подпись для диктора начинается с видимой, иначе голосом кнопку не нажать. */
export function LanguageSwitch({ language }: { language: Language }) {
  return (
    <div
      role="group"
      aria-label={messages[language].language}
      className="flex shrink-0 rounded-md border border-black/45 dark:border-white/40"
    >
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-label={`${option.toUpperCase()} ${NATIVE[option]}`}
          aria-pressed={option === language}
          className="min-h-11 min-w-11 rounded-[5px] text-sm font-medium text-zinc-700 aria-pressed:bg-foreground aria-pressed:text-background dark:text-zinc-300"
          onClick={() => setLanguage(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/**
 * Язык экрана. Адрес один, сборка статическая и всегда английская, поэтому
 * язык решает браузер: сохранённый выбор, а без него — первый из языков
 * пользователя.
 *
 * Без хуков намеренно: отсюда берёт скрипт серверный `layout.tsx`.
 */
export const LANGUAGES = ["ru", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

/** Префикс проекта: на github.io хранилище общее на все сайты владельца. */
export const LANGUAGE_KEY = "name-generator:language";

export function detectLanguage(): Language {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(LANGUAGE_KEY);
  } catch {
    // Хранилище запрещено — остаётся язык браузера.
  }
  if (stored === "ru" || stored === "en") return stored;
  return /^ru(-|$)/i.test(navigator.languages?.[0] ?? navigator.language) ? "ru" : "en";
}

/**
 * Тот же выбор до первой отрисовки. Страница собрана по-английски, и без
 * скрипта русский пользователь видел бы английский текст до гидратации.
 * Скрипт прячет её, `useLanguage` показывает уже переведённую; если код так
 * и не загрузился, через две секунды её показывает globals.css.
 *
 * Правило повторено текстом, а не взято из `detectLanguage.toString()`: после
 * минификации за текст функции никто не ручается. Совпадение держит тест.
 */
export const LANGUAGE_SCRIPT = `(function(){var s=null,e=document.documentElement,n=navigator;try{s=localStorage.getItem("${LANGUAGE_KEY}")}catch(_){}
if(s==="ru"||s!=="en"&&/^ru(-|$)/i.test(n.languages&&n.languages[0]||n.language)){e.lang="ru";e.setAttribute("data-language-pending","")}})()`;

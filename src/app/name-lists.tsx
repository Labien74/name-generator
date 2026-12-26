"use client";

import { Fragment, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { copyText } from "@/lib/copyText";
import type { GeneratedName } from "@/lib/names/types";
import {
  addCyrillic,
  removeName,
  saveName,
  setNote,
  undoRemove,
  useSavedNames,
  type SavedName,
} from "@/lib/savedNames";
import { dictionariesFor } from "@/lib/names/russian";
import { useRussianNames } from "@/lib/useRussianNames";
import type { Language } from "@/lib/language";
import { originLabel } from "./labels";
import { messages } from "./messages";

const CARD =
  "rounded-xl border border-black/[.08] bg-white p-4 sm:p-6 dark:border-white/[.145] dark:bg-zinc-950";
// Кнопки 44 на 44: меньше на телефоне пальцем не попасть.
const ICON_BUTTON =
  "flex size-11 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/[.05] dark:text-zinc-400 dark:hover:bg-white/[.08]";
// `peek` — широкий экран с мышью, см. globals.css: происхождение там справа и
// видно по наведению на строку. Прозрачное, а не убранное: место занято, строка
// не прыгает, а диктор его читает. Второе написание стоит под именем всегда,
// поэтому подпись там распадается на две ячейки сетки.
const NAME_BUTTON =
  "flex min-h-11 min-w-0 flex-1 cursor-copy flex-col justify-center rounded-md text-left text-lg text-black peek:grid peek:grid-cols-[minmax(0,1fr)_auto] peek:content-center peek:items-center peek:gap-x-4 dark:text-zinc-50";
const CAPTION = "max-w-full min-w-0 text-sm break-words text-zinc-500 peek:contents dark:text-zinc-400";
const ORIGIN =
  "transition-opacity peek:col-start-2 peek:row-start-1 peek:text-sm peek:opacity-0 peek:group-hover:opacity-100 peek:group-has-focus-visible:opacity-100";

const MESSAGE_MS = 2000;

/** Имя, каким его видно: крупное написание, его язык и второе, если есть. */
interface Written {
  text: string;
  lang: string | undefined;
  latin?: string;
}

const Name = ({ written: { text, lang } }: { written: Written }) => <span lang={lang}>{text}</span>;

/** Имя, касание которого его копирует, и подпись: латиница и откуда оно. */
function NameButton({
  written,
  origin,
  language,
  onCopy,
}: {
  written: Written;
  origin?: SavedName["origin"];
  language: Language;
  onCopy: (written: Written) => void;
}) {
  const id = useId();
  const label = originLabel(origin, language);
  const [place, century] = label?.split(" · ") ?? [];
  const t = messages[language];
  const { text, lang, latin } = written;
  return (
    <button
      type="button"
      aria-label={t.copy(text)}
      aria-describedby={latin || label ? id : undefined}
      className={NAME_BUTTON}
      onClick={() => onCopy(written)}
    >
      <span lang={lang} className="max-w-full min-w-0 break-words">
        {text}
      </span>
      {(latin || label) && (
        <span id={id} className={CAPTION}>
          {latin && (
            <span lang={t.nameLang} className="min-w-0 peek:row-start-2 peek:text-sm">
              {latin}
            </span>
          )}
          {latin && label && (
            // Пробелы снаружи: внутри скрытого span диктор их теряет.
            <>
              {" "}
              <span className="peek:hidden">·</span>{" "}
            </>
          )}
          {label && (
            <span className={ORIGIN}>
              {place}
              {century && (
                // Период не рвётся по тире, когда подпись занимает две строки.
                <>
                  {" · "}
                  <span className="whitespace-nowrap">{century}</span>
                </>
              )}
            </span>
          )}
        </span>
      )}
    </button>
  );
}

/** Выданные и сохранённые имена. Касание имени в любом из списков копирует. */
export function NameLists({
  names,
  language,
  cyrillic,
  onMore,
}: {
  names: GeneratedName[];
  language: Language;
  /** Просят ли имена кириллицей: русский экран и выбранное письмо. */
  cyrillic: boolean;
  onMore: () => void;
}) {
  const { items, removed, persisted } = useSavedNames();
  // Избранному нужен свой словарь, не по настройкам: его сохраняют и на
  // английском экране. Пока словаря нет, русской формы у имени тоже нет.
  const wanted = cyrillic
    ? items.flatMap((item) => (item.cyrillic ? [] : dictionariesFor(item)))
    : [];
  const { spell } = useRussianNames([...new Set(wanted)], names);
  const t = messages[language];
  // Что случилось, а не готовая фраза: язык могут сменить, пока она на экране.
  const [message, setMessage] = useState<{ copied?: Written }>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    addCyrillic(spell);
  }, [items, spell]);

  /** Без русской формы имя целиком латинское: два письма не смешиваются. */
  function write(made: GeneratedName | SavedName): Written {
    const russian = cyrillic
      ? (("cyrillic" in made ? made.cyrillic : undefined) ?? spell(made))
      : undefined;
    return russian
      ? { text: russian, lang: "ru", latin: made.name }
      : { text: made.name, lang: t.nameLang };
  }
  const written = names.map(write);

  /**
   * Нажатая кнопка исчезает вместе со строкой, и фокус падал на body: с
   * клавиатуры приходилось идти от начала страницы. Поэтому после удаления он
   * стоит на Undo, а после отмены — на вернувшемся имени.
   */
  const savedSection = useRef<HTMLElement>(null);
  const nextFocus = useRef<{ selector: string; preventScroll: boolean }>(undefined);
  useEffect(() => {
    if (!nextFocus.current) return;
    const { selector, preventScroll } = nextFocus.current;
    nextFocus.current = undefined;
    savedSection.current?.querySelector<HTMLElement>(selector)?.focus({ preventScroll });
  }, [items, removed]);

  /** detail 0 — нажали с клавиатуры. Под пальцем страница прыгать не должна. */
  function focusNext(selector: string, event: MouseEvent) {
    nextFocus.current = { selector, preventScroll: event.detail !== 0 };
  }

  async function copy(name: Written) {
    const copied = await copyText(name.text);
    setMessage(copied ? { copied: name } : {});
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(undefined), MESSAGE_MS);
  }

  return (
    <>
      {names.length > 0 && (
        <section className={CARD}>
          <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
            {t.tapHint}
          </p>
          <ul aria-label={t.generatedNames} className="flex flex-col divide-y divide-black/[.06] dark:divide-white/[.1]">
            {names.map((made, index) => {
              const { name, origin } = made;
              const { text } = written[index];
              const isSaved = items.some((item) => item.name === name);
              return (
                <li key={`${name}-${index}`} className="group flex items-center gap-2 py-1">
                  <NameButton written={written[index]} origin={origin} language={language} onCopy={copy} />
                  <button
                    type="button"
                    aria-label={isSaved ? t.unsave(text) : t.save(text)}
                    className={ICON_BUTTON}
                    onClick={() => (isSaved ? removeName(name) : saveName(made))}
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className={`size-6 stroke-current ${isSaved ? "fill-amber-400 text-amber-500" : "fill-none"}`}
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    >
                      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
          {/* На телефоне форма осталась выше: за новыми именами не листать. */}
          <button
            type="button"
            className="mt-3 min-h-11 w-full rounded-full border border-black/20 px-5 font-medium text-black transition-colors hover:bg-black/[.05] lg:hidden dark:border-white/30 dark:text-zinc-50 dark:hover:bg-white/[.08]"
            onClick={onMore}
          >
            {t.newNames}
          </button>
        </section>
      )}

      {names.length === 0 && (
        // Только на широком экране: там справа от формы иначе пустое место.
        <p className="hidden rounded-xl border border-dashed border-black/20 p-6 text-sm text-zinc-500 lg:block dark:border-white/20 dark:text-zinc-400">
          {t.empty}
        </p>
      )}

      {(items.length > 0 || removed) && (
        <section ref={savedSection} aria-labelledby="saved-names" className={`${CARD} flex flex-col gap-3`}>
          <h2 id="saved-names" className="text-lg font-semibold text-black dark:text-zinc-50">
            {t.savedNames}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {persisted ? t.keptOnDevice : t.notKept}
          </p>
          {items.length > 0 && (
            <ul className="flex flex-col gap-3">
              {items.map((item) => {
                const { name, note, origin } = item;
                const shown = write(item);
                return (
                  <li key={name} className="flex flex-col gap-1">
                    <div className="group flex items-center gap-2">
                      <NameButton written={shown} origin={origin} language={language} onCopy={copy} />
                      <button
                        type="button"
                        data-remove={name}
                        aria-label={t.remove(shown.text)}
                        className={ICON_BUTTON}
                        onClick={(event) => {
                          focusNext("[data-undo]", event);
                          removeName(name);
                        }}
                      >
                        <svg
                          aria-hidden
                          viewBox="0 0 24 24"
                          className="size-5 fill-none stroke-current"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        >
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                      </button>
                    </div>
                    {/* text-base: поле мельче 16px iOS при касании приближает. */}
                    <input
                      type="text"
                      aria-label={t.whoIs(shown.text)}
                      placeholder={t.notePlaceholder}
                      maxLength={200}
                      value={note}
                      onChange={(event) => setNote(name, event.target.value)}
                      className="min-h-11 rounded-md border border-black/45 bg-white px-3 py-2 text-base text-black placeholder:text-zinc-500 dark:border-white/40 dark:bg-black dark:text-zinc-50 dark:placeholder:text-zinc-400"
                    />
                  </li>
                );
              })}
            </ul>
          )}
          {removed && (
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span id="removed-name" className="min-w-0 break-words">
                {t.removed} <Name written={write(removed.item)} />
              </span>
              <button
                type="button"
                className="min-h-11 px-2 font-medium text-black underline dark:text-zinc-50"
                data-undo
                aria-describedby="removed-name"
                onClick={(event) => {
                  focusNext(`[data-remove="${CSS.escape(removed.item.name)}"]`, event);
                  undoRemove();
                }}
              >
                {t.undo}
              </button>
            </p>
          )}
        </section>
      )}

      {/* Имена целиком, а не только число: одинаковую фразу диктор второй раз не читает. */}
      <div aria-live="polite" aria-atomic data-testid="names-announcement" className="sr-only">
        {names.length > 0 && (
          <>
            {t.nameCount(names.length)}:{" "}
            {written.map((name, index) => (
              <Fragment key={index}>
                {index > 0 && ", "}
                <Name written={name} />
              </Fragment>
            ))}
          </>
        )}
      </div>

      <div
        role="status"
        className={
          message
            ? "fixed bottom-6 left-1/2 w-max max-w-[90vw] -translate-x-1/2 rounded-3xl bg-foreground px-5 py-3 text-sm text-background shadow-lg"
            : "sr-only"
        }
      >
        {message?.copied ? (
          <>
            {t.copied} <Name written={message.copied} />
          </>
        ) : (
          message && t.copyFailed
        )}
      </div>
    </>
  );
}

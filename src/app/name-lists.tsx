"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { copyText } from "@/lib/copyText";
import type { GeneratedName, NameOrigin } from "@/lib/names/types";
import {
  removeName,
  saveName,
  setNote,
  undoRemove,
  useSavedNames,
} from "@/lib/savedNames";
import { originLabel } from "./labels";

const CARD =
  "rounded-xl border border-black/[.08] bg-white p-4 sm:p-6 dark:border-white/[.145] dark:bg-zinc-950";
// Кнопки 44 на 44: меньше на телефоне пальцем не попасть.
const ICON_BUTTON =
  "flex size-11 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/[.05] dark:text-zinc-400 dark:hover:bg-white/[.08]";
// `peek` — широкий экран с мышью, см. globals.css: подпись там справа и видна
// по наведению на строку. Прозрачная, а не убранная: место занято, строка не
// прыгает, а диктор её читает.
const NAME_BUTTON =
  "flex min-h-11 min-w-0 flex-1 cursor-copy flex-col justify-center rounded-md text-left text-lg text-black peek:flex-row peek:items-center peek:justify-between peek:gap-4 dark:text-zinc-50";
const ORIGIN =
  "text-sm text-zinc-500 transition-opacity peek:shrink-0 peek:opacity-0 peek:group-hover:opacity-100 peek:group-has-focus-visible:opacity-100 dark:text-zinc-400";

const MESSAGE_MS = 2000;

/** Имя, касание которого его копирует, и подпись, откуда оно. */
function NameButton({
  name,
  origin,
  onCopy,
}: {
  name: string;
  origin?: NameOrigin;
  onCopy: (name: string) => void;
}) {
  const id = useId();
  const label = originLabel(origin);
  return (
    <button
      type="button"
      aria-label={`Copy ${name}`}
      aria-describedby={label && id}
      className={NAME_BUTTON}
      onClick={() => onCopy(name)}
    >
      <span className="max-w-full min-w-0 break-words">{name}</span>
      {label && (
        <span id={id} className={ORIGIN}>
          {label}
        </span>
      )}
    </button>
  );
}

/** Выданные и сохранённые имена. Касание имени в любом из списков копирует. */
export function NameLists({
  names,
  onMore,
}: {
  names: GeneratedName[];
  onMore: () => void;
}) {
  const { items, removed, persisted } = useSavedNames();
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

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

  async function copy(name: string) {
    const copied = await copyText(name);
    setMessage(copied ? `Copied: ${name}` : "Could not copy in this browser");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), MESSAGE_MS);
  }

  return (
    <>
      {names.length > 0 && (
        <section className={CARD}>
          <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
            Tap a name to copy it, the star to keep it.
          </p>
          <ul aria-label="Generated names" className="flex flex-col divide-y divide-black/[.06] dark:divide-white/[.1]">
            {names.map(({ name, origin }, index) => {
              const isSaved = items.some((item) => item.name === name);
              return (
                <li key={`${name}-${index}`} className="group flex items-center gap-2 py-1">
                  <NameButton name={name} origin={origin} onCopy={copy} />
                  <button
                    type="button"
                    aria-label={`${isSaved ? "Unsave" : "Save"} ${name}`}
                    className={ICON_BUTTON}
                    onClick={() => (isSaved ? removeName(name) : saveName(name, origin))}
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
            New names
          </button>
        </section>
      )}

      {names.length === 0 && (
        // Только на широком экране: там справа от формы иначе пустое место.
        <p className="hidden rounded-xl border border-dashed border-black/20 p-6 text-sm text-zinc-500 lg:block dark:border-white/20 dark:text-zinc-400">
          Names will appear here.
        </p>
      )}

      {(items.length > 0 || removed) && (
        <section ref={savedSection} aria-labelledby="saved-names" className={`${CARD} flex flex-col gap-3`}>
          <h2 id="saved-names" className="text-lg font-semibold text-black dark:text-zinc-50">
            Saved names
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {persisted
              ? "Kept only on this device. Clearing browser data erases the list."
              : "This browser does not allow storage: the list lasts only until you reload the page."}
          </p>
          {items.length > 0 && (
            <ul className="flex flex-col gap-3">
              {items.map(({ name, note, origin }) => (
                <li key={name} className="flex flex-col gap-1">
                  <div className="group flex items-center gap-2">
                    <NameButton name={name} origin={origin} onCopy={copy} />
                    <button
                      type="button"
                      data-remove={name}
                      aria-label={`Remove ${name}`}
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
                    aria-label={`Who is ${name}`}
                    placeholder="Who is it? e.g. innkeeper"
                    maxLength={200}
                    value={note}
                    onChange={(event) => setNote(name, event.target.value)}
                    className="min-h-11 rounded-md border border-black/45 bg-white px-3 py-2 text-base text-black placeholder:text-zinc-500 dark:border-white/40 dark:bg-black dark:text-zinc-50 dark:placeholder:text-zinc-400"
                  />
                </li>
              ))}
            </ul>
          )}
          {removed && (
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span id="removed-name" className="min-w-0 break-words">Removed {removed.item.name}</span>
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
                Undo
              </button>
            </p>
          )}
        </section>
      )}

      {/* Имена целиком, а не только число: одинаковую фразу диктор второй раз не читает. */}
      <div aria-live="polite" data-testid="names-announcement" className="sr-only">
        {names.length > 0 && `${names.length} ${names.length === 1 ? "name" : "names"}: ${names.map(({ name }) => name).join(", ")}`}
      </div>

      <div
        role="status"
        className={
          message
            ? "fixed bottom-6 left-1/2 w-max max-w-[90vw] -translate-x-1/2 rounded-3xl bg-foreground px-5 py-3 text-sm text-background shadow-lg"
            : "sr-only"
        }
      >
        {message}
      </div>
    </>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { countryOptions } from "./labels";
import { LanguageSwitch } from "./language-switch";
import { messages, type Messages } from "./messages";
import { NameLists } from "./name-lists";
import { Segmented } from "./segmented";
import {
  generateNamesWithOrigin,
  hasRealisticPeriod,
  offeredFantasyCultures,
  realisticNameCount,
} from "@/lib/names/generateNames";
import { FEW_NAMES } from "@/lib/names/datasets/countries";
import { russianCoverage } from "@/lib/names/russian";
import { useLanguage } from "@/lib/useLanguage";
import { NAME_SCRIPTS, setNameScript, useNameScript } from "@/lib/useNameScript";
import { useRussianNames, useSpareRussianNames } from "@/lib/useRussianNames";
import type {
  FantasyCulture,
  GeneratedName,
  RealisticCentury,
  RealisticRegion,
  Setting,
} from "@/lib/names/types";

// Порядок вариантов — порядок ключей словаря, он на обоих языках один.
const keysOf = <K extends string>(labels: Record<K, string>) => Object.keys(labels) as K[];
const SETTINGS = keysOf(messages.en.settings);
const REGIONS = keysOf(messages.en.regions);
const CENTURIES = keysOf(messages.en.centuries);

// "Any" sits first, next to Any region and Any century, and means the same
// thing they do: no filter. It replaces "Neutral", which promised something
// else — a separate unisex fund, hand-picked and never comparable between
// cells — and which below the engine quietly meant "masculine, only without
// a title": the patronymic took the male form and the surname filter merely
// dropped the gendered surnames. Male stays the default.
const GENDERS = keysOf(messages.en.genders);

// How many names one press generates. A list rather than a number input: ten
// discrete values need no typing, and on a phone a number input is unusable —
// it has no spinner arrows there, and this one clamped its value on every
// keystroke, so clearing the single digit snapped straight back to 1 and
// typing 7 ended up at 10. A list has no in-progress state to get wrong.
//
// Raising the ceiling means adding entries here, and nowhere else. Past about
// twenty the control is the wrong one again — see ROADMAP.
const COUNTS = Array.from({ length: 10 }, (_, index) => index + 1);

const FIELD =
  "flex min-w-0 flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300";
// 44 пикселя в высоту, как у кнопок имён: меньше на телефоне пальцем не попасть.
// Рамка не бледнее 3:1 к фону (WCAG 1.4.11).
// На 320 px поля уже: с обычными «1800–1900» теряет последнюю цифру.
const SELECT =
  "min-h-11 w-full rounded-md border border-black/45 bg-white px-1 text-base min-[360px]:px-2 text-black dark:border-white/40 dark:bg-black dark:text-zinc-50";
// Регион и страна во всю ширину, и длинное значение переносится на вторую строку:
// «Доминиканская Республика (мало имён)» на телефоне иначе режется. Узким полям
// перенос вреден: он рвёт «1800–1900» по тире.
const WIDE_SELECT = `${SELECT} leading-5 whitespace-normal`;
const CHECK =
  "flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300";

interface Settings {
  setting: Setting;
  gender: keyof Messages["genders"];
  count: number;
  region: RealisticRegion | "";
  /** Строка из `countriesByRegion`, "" значит «любая». */
  country: string;
  century: RealisticCentury | "";
  /** "" значит «любой регистр» — то же, чем "" значит «любой регион». */
  culture: FantasyCulture | "";
  includeTitle: boolean;
  includeNickname: boolean;
}

const INITIAL: Settings = {
  // Opens on the realistic side. That is what most of this generator is —
  // ten regions by six centuries of counted names against one syllable pool
  // for fantasy — and opening on fantasy hid the region and century controls
  // behind a select the newcomer had no reason to touch.
  setting: "realistic",
  gender: "male",
  count: 5,
  region: "",
  country: "",
  century: "",
  culture: "",
  includeTitle: false,
  includeNickname: false,
};

function namesFor({ region, country, century, culture, ...rest }: Settings): GeneratedName[] {
  return generateNamesWithOrigin({
    ...rest,
    region: region || undefined,
    country: country || undefined,
    century: century || undefined,
    culture: culture || "any",
  });
}

export default function Home() {
  const language = useLanguage();
  const t = messages[language];
  const [settings, setSettings] = useState(INITIAL);
  const [names, setNames] = useState<GeneratedName[]>([]);
  // Сколько раз нажали кнопку: по нему, а не по списку, решается прокрутка.
  const [presses, setPresses] = useState(0);
  const results = useRef<HTMLDivElement>(null);
  const script = useNameScript();
  const cyrillic = language === "ru" && script === "cyrillic";
  const {
    setting,
    gender,
    count,
    region,
    country,
    century,
    culture,
    includeTitle,
    includeNickname,
  } = settings;

  const coverage = russianCoverage(
    setting === "fantasy"
      ? { race: culture || "any" }
      : { region: region || undefined, country: country || undefined }
  );
  // Заранее, до первого нажатия: выбрал фэнтези — имена сразу выйдут по-русски.
  const { failed: cyrillicFailed } = useRussianNames(
    cyrillic ? coverage.dictionaries : [],
    names
  );
  useSpareRussianNames(cyrillic);

  // Страница собрана по-английски, и скрипт в head спрятал её, если нужен
  // русский. Показать можно, когда он нарисован: гидратация начинает с английского.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    if (language === "ru") root.removeAttribute("data-language-pending");
  }, [language]);

  /**
   * Показанный список всегда отвечает выбранным настройкам. Раньше смена
   * фильтра оставляла прежние имена, и под «Japan» стояли поляки: тестеры
   * читали это как сломанный фильтр. Пересобрать лучше, чем очистить:
   * мастер и так меняет фильтр ради новых имён, а понравившееся сохраняет
   * звёздочкой. До первого нажатия показывать нечего.
   */
  function change(patch: Partial<Settings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    if (names.length > 0) {
      setNames(namesFor(next));
    }
  }

  /**
   * Count меняет длину списка, а не сами имена: с 5 на 6 — это «ещё одно»,
   * а не «другие шесть». Движок просят о полном числе: среди стольких разных
   * имён всегда хватит тех, которых на экране ещё нет.
   */
  function changeCount(nextCount: number) {
    const next = { ...settings, count: nextCount };
    setSettings(next);
    if (names.length === 0) return;
    const fresh =
      nextCount > names.length
        ? namesFor(next).filter(({ name }) => !names.some((shown) => shown.name === name))
        : [];
    setNames([...names, ...fresh].slice(0, nextCount));
  }

  function generate() {
    setNames(namesFor(settings));
    setPresses(presses + 1);
  }

  /**
   * На телефоне список стоит под формой, и без прокрутки нажатие выглядит так,
   * будто ничего не случилось. Только по кнопке: тот, кто меняет фильтр, занят
   * формой, и уводить его от неё нельзя.
   */
  useEffect(() => {
    // Первый блок — выданные имена, под ним сохранённые: их длина не в счёт.
    const list = results.current?.firstElementChild;
    if (presses === 0 || !list) return;
    const { top, bottom } = list.getBoundingClientRect();
    if (top >= 0 && bottom <= window.innerHeight) return;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    list.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }, [presses]);

  const regions = [
    { value: "", label: t.any.region },
    ...REGIONS.map((value) => ({ value, label: t.regions[value] })),
  ].map((option) => ({
    ...option,
    disabled: !hasRealisticPeriod(
      (option.value as RealisticRegion) || undefined,
      century || undefined,
      gender
    ),
  }));
  const inCountry = country || undefined;
  /**
   * Тонкое сочетание помечается, а не прячется: имена верные, просто скоро
   * повторятся. Только у страны — на уровне региона тонких ячеек нет.
   */
  const withFewNames = (label: string, forCentury: string, forCountry: string) => {
    if (!region || !forCentury || !forCountry) return label;
    const total = realisticNameCount(region, forCentury as RealisticCentury, gender, forCountry);
    return total > 0 && total < FEW_NAMES ? `${label} (${t.fewNames})` : label;
  };
  const centuries = [
    { value: "", label: t.any.century },
    ...CENTURIES.map((value) => ({ value, label: t.centuries[value] })),
  ].map((option) => ({
    ...option,
    // У выбранного века пометку несёт поле страны: в половине экрана она
    // обрезалась до «1300–1550 (fev».
    label:
      option.value === century
        ? option.label
        : withFewNames(option.label, option.value, country),
    disabled: !hasRealisticPeriod(
      region || undefined,
      (option.value as RealisticCentury) || undefined,
      gender,
      inCountry
    ),
  }));
  const rows = region ? countryOptions(region, language) : [];
  const countries = rows.length > 1
    ? rows.map(({ value, label }) => ({
        value,
        label: withFewNames(label, century, value),
        disabled: !hasRealisticPeriod(region || undefined, century || undefined, gender, value),
      }))
    : [];
  const hintId = [...regions, ...countries, ...centuries].some((option) => option.disabled)
    ? "greyed-out-hint"
    : undefined;

  const scriptHint = !cyrillic
    ? undefined
    : coverage.names === "none"
      ? t.onlyLatin
      : cyrillicFailed
        ? t.cyrillicFailed
        : coverage.names === "some"
          ? t.partlyLatin
          : undefined;

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-4 py-6 font-sans sm:px-6 lg:py-16 dark:bg-black">
      {/* Здесь, а не в metadata: оттуда Next после загрузки возвращал бы
          английский заголовок. В собранной странице он всё равно есть. */}
      <title>{t.title}</title>
      <main className="grid w-full max-w-xl items-start gap-4 lg:max-w-5xl lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-8">
        <div className="flex items-center justify-between gap-2 lg:col-span-2">
          <h1 className="min-w-0 text-2xl font-semibold text-black dark:text-zinc-50">{t.title}</h1>
          <LanguageSwitch language={language} />
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl border border-black/[.08] bg-white p-4 sm:p-6 dark:border-white/[.145] dark:bg-zinc-950">
          <label className={FIELD}>
            {t.setting}
            <select
              className={SELECT}
              value={setting}
              onChange={(event) => {
                // Region and century only exist for Realistic, but their
                // state would otherwise survive a trip through Fantasy and
                // come back paired with a gender that period cannot serve.
                change({
                  setting: event.target.value as Setting,
                  region: "",
                  country: "",
                  century: "",
                  culture: "",
                });
              }}
            >
              {SETTINGS.map((value) => (
                <option key={value} value={value}>
                  {t.settings[value]}
                </option>
              ))}
            </select>
          </label>

          <label className={FIELD}>
            {t.count}
            <select
              className={SELECT}
              value={count}
              onChange={(event) => changeCount(Number(event.target.value))}
            >
              {COUNTS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          {/* Список из одного «Any» хуже, чем никакого: поле есть, только если
              порог прошла хоть одна раса. */}
          {setting === "fantasy" && offeredFantasyCultures.length > 0 && (
            <label className={`${FIELD} col-span-2`}>
              {t.race}
              <select
                className={SELECT}
                value={culture}
                onChange={(event) =>
                  change({ culture: event.target.value as FantasyCulture | "" })
                }
              >
                <option value="">{t.any.race}</option>
                {offeredFantasyCultures.map((option) => (
                  <option key={option} value={option}>
                    {t.races[option]}
                  </option>
                ))}
              </select>
            </label>
          )}

          {setting === "realistic" && (
            <>
              <label className={`${FIELD} col-span-2`}>
                {t.region}
                <select
                  className={WIDE_SELECT}
                  aria-describedby={hintId}
                  value={region}
                  onChange={(event) =>
                    change({ region: event.target.value as RealisticRegion | "", country: "" })
                  }
                >
                  {regions.map((option) => (
                    <option key={option.value} value={option.value} disabled={option.disabled}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              {countries.length > 0 && (
                <label className={`${FIELD} col-span-2`}>
                  {t.country}
                  <select
                    className={WIDE_SELECT}
                    aria-describedby={hintId}
                    value={country}
                    onChange={(event) => change({ country: event.target.value })}
                  >
                    <option value="">{t.any.country}</option>
                    {countries.map((option) => (
                      <option key={option.value} value={option.value} disabled={option.disabled}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className={FIELD}>
                {t.century}
                <select
                  className={SELECT}
                  aria-describedby={hintId}
                  value={century}
                  onChange={(event) =>
                    change({ century: event.target.value as RealisticCentury | "" })
                  }
                >
                  {centuries.map((option) => (
                    <option key={option.value} value={option.value} disabled={option.disabled}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          <label className={setting === "fantasy" ? `${FIELD} col-span-2` : FIELD}>
            {t.gender}
            <select
              className={SELECT}
              value={gender}
              onChange={(event) =>
                change({ gender: event.target.value as Settings["gender"] })
              }
            >
              {GENDERS.map((value) => (
                <option
                  key={value}
                  value={value}
                  // Only the realistic setting has cells that can be empty.
                  // Nine of them are — pre-modern North America, Latin
                  // America and sub-Saharan Africa — and there not even Any
                  // has anything to lift a filter on.
                  disabled={
                    setting === "realistic" &&
                    !hasRealisticPeriod(
                      region || undefined,
                      century || undefined,
                      value,
                      inCountry
                    )
                  }
                >
                  {t.genders[value]}
                </option>
              ))}
            </select>
          </label>

          {setting === "realistic" && hintId && (
            <p id={hintId} className="col-span-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t.greyedOut}
            </p>
          )}

          <div className="col-span-2 flex flex-wrap gap-x-4">
            <label className={CHECK}>
              <input
                type="checkbox"
                className="size-5"
                checked={includeTitle}
                onChange={(event) => change({ includeTitle: event.target.checked })}
              />
              {t.includeTitle}
            </label>
            <label className={CHECK}>
              <input
                type="checkbox"
                className="size-5"
                checked={includeNickname}
                onChange={(event) => change({ includeNickname: event.target.checked })}
              />
              {t.includeNickname}
            </label>
          </div>

          {language === "ru" && (
            <div className="col-span-2 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                <span aria-hidden>{t.nameScript}</span>
                <Segmented
                  label={t.nameScript}
                  describedBy={scriptHint && "script-hint"}
                  options={NAME_SCRIPTS.map((value) => ({ value, text: t.nameScripts[value] }))}
                  value={script}
                  onChange={setNameScript}
                />
              </div>
              {scriptHint && (
                <p id="script-hint" className="text-sm text-zinc-500 dark:text-zinc-400">
                  {scriptHint}
                </p>
              )}
            </div>
          )}

          <button
            className="col-span-2 rounded-full bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            onClick={generate}
          >
            {names.length === 0 ? t.generate : t.newNames}
          </button>
        </div>

        <div ref={results} className="flex min-w-0 flex-col gap-4 *:scroll-mt-4 lg:gap-8">
          <NameLists
            names={names}
            language={language}
            cyrillic={cyrillic}
            onMore={generate}
          />
        </div>
      </main>
    </div>
  );
}

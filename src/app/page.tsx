"use client";

import { useEffect, useRef, useState } from "react";
import { NameLists } from "./name-lists";
import {
  generateNames,
  hasRealisticPeriod,
  offeredFantasyCultures,
  realisticNameCount,
} from "@/lib/names/generateNames";
import { countriesByRegion, FEW_NAMES } from "@/lib/names/datasets/countries";
import type {
  FantasyCulture,
  GenderRequest,
  RealisticCentury,
  RealisticRegion,
  Setting,
} from "@/lib/names/types";

const SETTINGS: { value: Setting; label: string }[] = [
  { value: "fantasy", label: "Fantasy" },
  { value: "realistic", label: "Realistic" },
];

// "Any" sits first, next to Any region and Any century, and means the same
// thing they do: no filter. It replaces "Neutral", which promised something
// else — a separate unisex fund, hand-picked and never comparable between
// cells — and which below the engine quietly meant "masculine, only without
// a title": the patronymic took the male form and the surname filter merely
// dropped the gendered surnames. Male stays the default.
const GENDERS: { value: GenderRequest; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

// Фонетические регистры фэнтези. Названы все восемь, включая те, что порог
// ещё не прошли и в список пока не попадают: фаза 3 открывает их, дописывая
// слова, и название должно быть на месте заранее.
//
// Контрол показывается, только если порог прошёл хоть кто-то
// (`offeredFantasyCultures`): список из одного «Any» — это контрол, который
// ничего не выбирает, и он хуже, чем его отсутствие. В фазе 2 не прошёл
// никто, в v0.30.0 его открыли два человеческих регистра, в v0.32.0
// добавился гном — и каждый раз экран не правился, список считается из
// данных.
const FANTASY_CULTURE_LABELS: Record<FantasyCulture, string> = {
  elvish: "Elvish",
  dwarvish: "Dwarvish",
  orcish: "Orcish",
  halfling: "Halfling",
  draconic: "Draconic",
  infernal: "Infernal",
  human_north: "Human (north)",
  human_south: "Human (south)",
};

const REGIONS: { value: RealisticRegion | ""; label: string }[] = [
  { value: "", label: "Any" },
  { value: "western_europe", label: "Western Europe" },
  { value: "eastern_europe", label: "Eastern Europe" },
  { value: "northern_europe", label: "Northern Europe" },
  { value: "north_america", label: "North America" },
  { value: "latin_america", label: "Latin America" },
  { value: "central_asia", label: "Central Asia" },
  { value: "mena", label: "Middle East & North Africa" },
  { value: "subsaharan_africa", label: "Sub-Saharan Africa" },
  { value: "india", label: "India" },
  { value: "japan", label: "Japan" },
  { value: "china", label: "China" },
];

const CENTURIES: { value: RealisticCentury | ""; label: string }[] = [
  { value: "", label: "Any" },
  { value: "600_1100", label: "600–1100" },
  { value: "1100_1300", label: "1100–1300" },
  { value: "1300_1550", label: "1300–1550" },
  { value: "1550_1800", label: "1550–1800" },
  { value: "1800_1900", label: "1800–1900" },
  { value: "20th_century", label: "20th century" },
  { value: "21st_century", label: "21st century" },
];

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
const SELECT =
  "min-h-11 w-full rounded-md border border-black/45 bg-white px-2 text-base text-black dark:border-white/40 dark:bg-black dark:text-zinc-50";
const CHECK =
  "flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300";

interface Settings {
  setting: Setting;
  gender: GenderRequest;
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

function namesFor({ region, country, century, culture, ...rest }: Settings): string[] {
  return generateNames({
    ...rest,
    region: region || undefined,
    country: country || undefined,
    century: century || undefined,
    culture: culture || "any",
  });
}

export default function Home() {
  const [settings, setSettings] = useState(INITIAL);
  const [names, setNames] = useState<string[]>([]);
  // Сколько раз нажали кнопку: по нему, а не по списку, решается прокрутка.
  const [presses, setPresses] = useState(0);
  const results = useRef<HTMLDivElement>(null);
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
        ? namesFor(next).filter((name) => !names.includes(name))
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

  const regions = REGIONS.map((option) => ({
    ...option,
    disabled: !hasRealisticPeriod(option.value || undefined, century || undefined, gender),
  }));
  const inCountry = country || undefined;
  /**
   * Тонкое сочетание помечается, а не прячется: имена верные, просто скоро
   * повторятся. Только у страны — на уровне региона тонких ячеек нет.
   */
  const withFewNames = (label: string, forCentury: string, forCountry: string) => {
    if (!region || !forCentury || !forCountry) return label;
    const total = realisticNameCount(region, forCentury as RealisticCentury, gender, forCountry);
    return total > 0 && total < FEW_NAMES ? `${label} (few names)` : label;
  };
  const centuries = CENTURIES.map((option) => ({
    ...option,
    // У выбранного века пометку несёт поле страны: в половине экрана она
    // обрезалась до «1300–1550 (fev».
    label:
      option.value === century
        ? option.label
        : withFewNames(option.label, option.value, country),
    disabled: !hasRealisticPeriod(
      region || undefined,
      option.value || undefined,
      gender,
      inCountry
    ),
  }));
  const rows = region ? countriesByRegion[region] : [];
  const countries = rows.length > 1
    ? rows.map(({ id, label }) => ({
        value: id,
        label: withFewNames(label, century, id),
        disabled: !hasRealisticPeriod(region || undefined, century || undefined, gender, id),
      }))
    : [];
  const hintId = [...regions, ...countries, ...centuries].some((option) => option.disabled)
    ? "greyed-out-hint"
    : undefined;

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-4 py-6 font-sans sm:px-6 lg:py-16 dark:bg-black">
      <main className="grid w-full max-w-xl items-start gap-4 lg:max-w-5xl lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-8">
        <h1 className="text-2xl font-semibold text-black lg:col-span-2 dark:text-zinc-50">
          Name Generator
        </h1>

        <div className="grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl border border-black/[.08] bg-white p-4 sm:p-6 dark:border-white/[.145] dark:bg-zinc-950">
          <label className={FIELD}>
            Setting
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
              {SETTINGS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className={FIELD}>
            Count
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

          {setting === "fantasy" && offeredFantasyCultures.length > 0 && (
            <label className={`${FIELD} col-span-2`}>
              Race
              <select
                className={SELECT}
                value={culture}
                onChange={(event) =>
                  change({ culture: event.target.value as FantasyCulture | "" })
                }
              >
                <option value="">Any</option>
                {offeredFantasyCultures.map((option) => (
                  <option key={option} value={option}>
                    {FANTASY_CULTURE_LABELS[option]}
                  </option>
                ))}
              </select>
            </label>
          )}

          {setting === "realistic" && (
            <>
              <label className={`${FIELD} col-span-2`}>
                Region
                <select
                  className={SELECT}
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
                  Country
                  <select
                    className={SELECT}
                    aria-describedby={hintId}
                    value={country}
                    onChange={(event) => change({ country: event.target.value })}
                  >
                    <option value="">Any</option>
                    {countries.map((option) => (
                      <option key={option.value} value={option.value} disabled={option.disabled}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className={FIELD}>
                Century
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
            Gender
            <select
              className={SELECT}
              value={gender}
              onChange={(event) =>
                change({ gender: event.target.value as GenderRequest })
              }
            >
              {GENDERS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  // Only the realistic setting has cells that can be empty.
                  // Nine of them are — pre-modern North America, Latin
                  // America and sub-Saharan Africa — and there not even Any
                  // has anything to lift a filter on.
                  disabled={
                    setting === "realistic" &&
                    !hasRealisticPeriod(
                      region || undefined,
                      century || undefined,
                      option.value,
                      inCountry
                    )
                  }
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {setting === "realistic" && hintId && (
            <p id={hintId} className="col-span-2 text-sm text-zinc-500 dark:text-zinc-400">
              Greyed-out options have no names for this combination.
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
              Include title
            </label>
            <label className={CHECK}>
              <input
                type="checkbox"
                className="size-5"
                checked={includeNickname}
                onChange={(event) => change({ includeNickname: event.target.checked })}
              />
              Include nickname
            </label>
          </div>

          <button
            className="col-span-2 rounded-full bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            onClick={generate}
          >
            {names.length === 0 ? "Generate" : "New names"}
          </button>
        </div>

        <div ref={results} className="flex min-w-0 flex-col gap-4 *:scroll-mt-4 lg:gap-8">
          <NameLists names={names} onMore={generate} />
        </div>
      </main>
    </div>
  );
}

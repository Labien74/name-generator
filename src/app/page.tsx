"use client";

import { useState } from "react";
import { NameLists } from "./name-lists";
import {
  generateNames,
  hasRealisticPeriod,
  offeredFantasyCultures,
} from "@/lib/names/generateNames";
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

interface Settings {
  setting: Setting;
  gender: GenderRequest;
  count: number;
  region: RealisticRegion | "";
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
  century: "",
  culture: "",
  includeTitle: false,
  includeNickname: false,
};

function namesFor({ region, century, culture, ...rest }: Settings): string[] {
  return generateNames({
    ...rest,
    region: region || undefined,
    century: century || undefined,
    culture: culture || "any",
  });
}

export default function Home() {
  const [settings, setSettings] = useState(INITIAL);
  const [names, setNames] = useState<string[]>([]);
  const { setting, gender, count, region, century, culture, includeTitle, includeNickname } =
    settings;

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

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col gap-8">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Name Generator by Setting
        </h1>

        <div className="flex flex-col gap-4 rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-zinc-950">
          <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Setting
            <select
              className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
              value={setting}
              onChange={(event) => {
                // Region and century only exist for Realistic, but their
                // state would otherwise survive a trip through Fantasy and
                // come back paired with a gender that period cannot serve.
                change({
                  setting: event.target.value as Setting,
                  region: "",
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

          {setting === "fantasy" && offeredFantasyCultures.length > 0 && (
            <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Register
              <select
                className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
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
              <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Region
                <select
                  className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
                  value={region}
                  onChange={(event) =>
                    change({ region: event.target.value as RealisticRegion | "" })
                  }
                >
                  {REGIONS.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={
                        !hasRealisticPeriod(
                          option.value || undefined,
                          century || undefined,
                          gender
                        )
                      }
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Century
                <select
                  className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
                  value={century}
                  onChange={(event) =>
                    change({ century: event.target.value as RealisticCentury | "" })
                  }
                >
                  {CENTURIES.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={
                        !hasRealisticPeriod(
                          region || undefined,
                          option.value || undefined,
                          gender
                        )
                      }
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Gender
            <select
              className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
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
                      option.value
                    )
                  }
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Count
            <select
              className="rounded-md border border-black/[.08] bg-white px-3 py-2 text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
              value={count}
              onChange={(event) => change({ count: Number(event.target.value) })}
            >
              {COUNTS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-2 pt-1">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={includeTitle}
                onChange={(event) => change({ includeTitle: event.target.checked })}
              />
              Include title
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={includeNickname}
                onChange={(event) => change({ includeNickname: event.target.checked })}
              />
              Include nickname
            </label>
          </div>

          <button
            className="mt-2 rounded-full bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            onClick={() => setNames(namesFor(settings))}
          >
            {names.length === 0 ? "Generate" : "More"}
          </button>
        </div>

        <NameLists names={names} />
      </main>
    </div>
  );
}

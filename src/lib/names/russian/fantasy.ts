import { isFantasyHumanCulture } from "../datasets/fantasyHumanRegisters";
import type { FantasyCultureRequest, NameParts, NamePiece } from "../types";
import { agree, joinRussian, type Form } from "./compose";
import { compounds, epithets, titles, wholeNicknames } from "./fantasyBynames";
import { pieces, words } from "./fantasyWords";

function lookUp(dictionary: Map<string, string>, latin: string): string {
  const russian = dictionary.get(latin);
  if (russian === undefined) throw new Error(`No Russian form for "${latin}"`);
  return russian;
}

/** Собранное слово сперва ищется целиком: у неудачных стыков своя запись. */
function word(piece: NamePiece): string {
  if (typeof piece === "string") return lookUp(words, piece);
  const [start, end] = piece;
  return words.get(start + end) ?? joinRussian(lookUp(pieces, start), lookUp(pieces, end));
}

function nickname(race: keyof typeof compounds, piece: NamePiece, bearer: Form): string {
  if (typeof piece === "string") {
    return agree(lookUp(epithets, piece.replace(/^the /, "")), bearer);
  }
  const whole = wholeNicknames.get(piece.join(" "));
  if (whole) return agree(whole, bearer);
  const { kind, stems, heads } = compounds[race];
  const stem = lookUp(stems, piece[0]);
  const head = lookUp(heads, piece[1]);
  if (kind === "solid") return stem + head;
  if (kind === "of") return `${agree(stem, bearer)} ${head}`;

  const [adjective, genitive] = stem.split("|");
  const [form, part] = head.split(":");
  if (part) return `${agree(adjective, form as Form)} ${part}`;
  const agent = agree(head.replace("+", ""), bearer);
  return genitive && !head.startsWith("+")
    ? `${agent} ${genitive}`
    : `${agree(adjective, bearer)} ${agent}`;
}

/** Бросает на слове без русской формы: перехватывает `russianName`. */
export function russianFantasyName(
  race: FantasyCultureRequest,
  parts: NameParts
): string | undefined {
  if (race !== "any" && isFantasyHumanCulture(race)) return undefined;
  // Третий набор пола не называет, и по-русски он согласуется в мужском роде.
  const bearer = parts.gender === "female" ? "f" : "m";
  return [
    parts.title && agree(lookUp(titles, parts.title), bearer),
    word(parts.given),
    word(parts.second),
    parts.nickname && nickname(race, parts.nickname, bearer),
  ]
    .filter(Boolean)
    .join(" ");
}

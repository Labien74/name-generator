/**
 * Склейка отчества с отцовским именем.
 *
 * Живёт отдельным модулем, а не в `generateNames`, потому что её зовут обе
 * стороны: движок, когда строит имя, и перепись, когда перечисляет все
 * достижимые вторые элементы ячейки. Пока она лежала в движке, перепись
 * импортировала движок, и подключить перепись к движку (а человеческим
 * регистрам фэнтези это нужно — они меряют глубину ею) значило бы замкнуть
 * круг. Функция чистая, зависимостей у неё нет, и этот модуль — её место.
 */
export function patronymicOf(
  father: string,
  { prefix, suffix }: { prefix?: string; suffix?: string }
): string {
  const merges =
    suffix !== undefined &&
    father.endsWith("s") &&
    suffix.startsWith("s") &&
    !(suffix === "sen" && father.endsWith("us"));
  const ending = merges ? suffix.slice(1) : suffix ?? "";
  return `${prefix ? `${prefix} ` : ""}${father}${ending}`;
}

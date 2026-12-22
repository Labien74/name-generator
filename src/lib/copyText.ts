/**
 * Кладёт текст в буфер и отвечает, получилось ли.
 *
 * Второй способ нужен не старым браузерам, а встроенным: окно внутри
 * мессенджера часто запрещает `navigator.clipboard`, а ссылку на генератор
 * открывают именно там. `execCommand` помечен устаревшим, но замены для этого
 * случая нет.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyThroughSelection(text);
  }
}

function copyThroughSelection(text: string): boolean {
  const focused = document.activeElement;
  const area = document.createElement("textarea");
  area.value = text;
  // readOnly, чтобы телефон не поднял клавиатуру.
  area.readOnly = true;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.focus({ preventScroll: true });
  area.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

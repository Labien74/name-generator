import { within } from "@testing-library/react";

/** Имя из строки списка: рядом с ним в той же строке стоит подпись, откуда оно. */
export function nameIn(item: HTMLElement): string {
  const label = within(item)
    .getByRole("button", { name: /^Copy / })
    .getAttribute("aria-label");
  return label!.slice("Copy ".length);
}

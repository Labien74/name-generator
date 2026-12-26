import { beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { LANGUAGE_KEY } from "@/lib/language";

/** Словарь лежит отдельным файлом, и сеть может его не отдать. */
const dictionary = vi.hoisted(() => ({ broken: true }));
vi.mock("@/lib/names/russian", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/names/russian")>();
  return {
    get russianName() {
      if (dictionary.broken) throw new Error("Failed to load chunk");
      return actual.russianName;
    },
  };
});

const Home = (await import("../page")).default;
const settle = () => act(async () => void (await new Promise((done) => setTimeout(done, 20))));

beforeEach(() => localStorage.setItem(LANGUAGE_KEY, "ru"));

it("без словаря имена латиницей, экран об этом говорит, а новое нажатие пробует снова", async () => {
  render(<Home />);
  await settle();
  fireEvent.change(screen.getByLabelText("Сеттинг"), { target: { value: "fantasy" } });
  fireEvent.click(screen.getByRole("button", { name: "Сгенерировать" }));
  await settle();
  const first = () =>
    within(screen.getAllByRole("list")[0]).getAllByRole("listitem")[0].querySelector("button > span")!;
  expect(first()).toHaveAttribute("lang", "und-Latn");
  expect(screen.getByRole("group", { name: "Имена" })).toHaveAccessibleDescription(/не загрузилась/);

  dictionary.broken = false;
  fireEvent.click(screen.getAllByRole("button", { name: "Новые имена" })[0]);
  await settle();
  expect(first()).toHaveAttribute("lang", "ru");
  expect(screen.queryByText(/не загрузилась/)).not.toBeInTheDocument();
});

import { beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { LANGUAGE_KEY } from "@/lib/language";
import { setLanguage } from "@/lib/useLanguage";

/** Словари лежат отдельными файлами, и сеть может их не отдать. */
const network = vi.hoisted(() => ({ broken: true, asked: [] as string[] }));
vi.mock("@/lib/names/russian/fantasy", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/names/russian/fantasy")>();
  return {
    get russianFantasyName() {
      network.asked.push("fantasy");
      if (network.broken) throw new Error("Failed to load chunk");
      return actual.russianFantasyName;
    },
  };
});
vi.mock("@/lib/names/russian/english", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/names/russian/english")>();
  return {
    get english() {
      network.asked.push("english");
      if (network.broken) throw new Error("Failed to load chunk");
      return actual.english;
    },
  };
});

const Home = (await import("../page")).default;
const settle = () => act(async () => void (await new Promise((done) => setTimeout(done, 20))));
const choose = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const first = () =>
  within(screen.getAllByRole("list")[0]).getAllByRole("listitem")[0].querySelector("button > span")!;

beforeEach(() => {
  // Простой не наступает: здесь только словари по требованию, запас — в cyrillicPreload.
  vi.stubGlobal("requestIdleCallback", () => 0);
  network.broken = true;
  network.asked = [];
});

it("английский экран не грузит ни одного словаря", async () => {
  localStorage.setItem(LANGUAGE_KEY, "en");
  render(<Home />);
  fireEvent.click(screen.getByRole("button", { name: "Generate" }));
  choose("Setting", "fantasy");
  await settle();
  expect(network.asked).toEqual([]);
});

it.each([
  ["realistic", "english"],
  ["fantasy", "fantasy"],
])(
  "%s без словаря латиницей, экран об этом говорит, новое нажатие пробует снова",
  async (setting, dictionary) => {
    act(() => setLanguage("ru"));
    render(<Home />);
    // Экран открывается на реализме: то, что он успел спросить, не в счёт.
    choose("Сеттинг", setting);
    // Раса задана: при «Любой» выпадают и люди, а их пишет другой словарь.
    if (setting === "fantasy") choose("Раса", "elvish");
    await settle();
    network.asked = [];
    if (setting === "realistic") {
      choose("Регион", "western_europe");
      choose("Страна", "britain");
    }
    fireEvent.click(screen.getByRole("button", { name: "Сгенерировать" }));
    // Не паузой, а ожиданием: первый импорт словаря в тесте небыстрый, а рядом с
    // полным прогоном он дольше обычной секунды.
    const slow = { timeout: 4000 };
    await waitFor(
      () =>
        expect(screen.getByRole("group", { name: "Имена" })).toHaveAccessibleDescription(
          /не загрузилась/
        ),
      slow
    );
    expect(first()).toHaveAttribute("lang", "und-Latn");

    network.broken = false;
    fireEvent.click(screen.getAllByRole("button", { name: "Новые имена" })[0]);
    await waitFor(() => expect(first()).toHaveAttribute("lang", "ru"), slow);
    expect(screen.queryByText(/не загрузилась/)).not.toBeInTheDocument();
    // Второй сеттинг за компанию не грузится.
    expect(new Set(network.asked)).toEqual(new Set([dictionary]));
  }
);

import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "../page";
import { countriesByRegion } from "@/lib/names/datasets/countries";
import { realisticDataset } from "@/lib/names/datasets/realistic";

/** Третий селект: Region → Country → Century. */
beforeEach(() => localStorage.clear());

const select = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const options = (label: string) =>
  within(screen.getByLabelText(label)).getAllByRole("option") as HTMLOptionElement[];
const option = (label: string, value: string) =>
  options(label).find((item) => item.value === value)!;

describe("селект страны", () => {
  it("появляется после выбора региона, по умолчанию Any", () => {
    render(<Home />);
    expect(screen.queryByLabelText("Country")).not.toBeInTheDocument();
    select("Region", "eastern_europe");
    expect(screen.getByLabelText("Country")).toHaveValue("");
    expect(options("Country")).toHaveLength(countriesByRegion.eastern_europe.length + 1);
  });

  it("не показывается там, где выбирать не из чего", () => {
    render(<Home />);
    select("Region", "japan");
    expect(screen.queryByLabelText("Country")).not.toBeInTheDocument();
  });

  it("гасит века и пол, которых у страны нет", () => {
    render(<Home />);
    select("Region", "eastern_europe");
    select("Country", "slovakia");
    expect(option("Century", "600_1100").disabled).toBe(true);
    expect(option("Century", "21st_century").disabled).toBe(false);
    // С v0.54.0 у каждой страны есть оба пола, поэтому пустой пол сделан нарочно.
    const cell = realisticDataset.mena_20th_century;
    const { female } = cell;
    cell.female = female.filter(({ culture }) => culture !== "QA");
    try {
      select("Region", "mena");
      select("Country", "qatar");
      select("Century", "20th_century");
      expect(option("Gender", "female").disabled).toBe(true);
    } finally {
      cell.female = female;
    }
  });

  it("помечает тонкие сочетания, но не прячет", () => {
    render(<Home />);
    select("Region", "eastern_europe");
    expect(option("Century", "600_1100").text).toBe("600–1100");
    select("Country", "croatia");
    expect(option("Century", "600_1100").text).toBe("600–1100 (few names)");
    expect(option("Century", "600_1100").disabled).toBe(false);
    expect(option("Century", "21st_century").text).toBe("21st century");
    // Выбранный век стоит в узком поле, пометку показывает страна.
    select("Century", "600_1100");
    expect(option("Century", "600_1100").text).toBe("600–1100");
    expect(option("Country", "croatia").text).toBe("Croatia (few names)");
  });

  it("сбрасывается при смене региона и сеттинга", () => {
    render(<Home />);
    select("Region", "eastern_europe");
    select("Country", "czechia");
    select("Region", "western_europe");
    expect(screen.getByLabelText("Country")).toHaveValue("");
    select("Country", "france");
    select("Setting", "fantasy");
    select("Setting", "realistic");
    expect(screen.queryByLabelText("Country")).not.toBeInTheDocument();
  });
});

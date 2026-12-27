import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import Home from "../page";
import { nameIn } from "./nameIn";
import { realisticDataset } from "@/lib/names/datasets/realistic";
import { fantasyDataset } from "@/lib/names/datasets/fantasy";
import { fantasyRealNames } from "@/lib/names/datasets/fantasyRealNames";
import { offeredFantasyCultures } from "@/lib/names/generateNames";
import { fantasyRegisterBynames } from "@/lib/names/datasets/fantasyRegisterBynames";

describe("Home (name generator screen)", () => {
  it("renders all controls with no results yet", () => {
    render(<Home />);

    expect(screen.getByText("Setting")).toBeInTheDocument();
    expect(screen.getByText("Gender")).toBeInTheDocument();
    expect(screen.getByText("Count")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Generate" })).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("offers exactly two settings: Fantasy and Realistic", () => {
    render(<Home />);

    const settingSelect = screen.getByLabelText("Setting") as HTMLSelectElement;
    const options = Array.from(settingSelect.options).map((option) => option.value);

    expect(options).toEqual(["fantasy", "realistic"]);
  });

  it("opens on Realistic, with the region and century controls already there", () => {
    // The generator is a tool for a game master, and the realistic side is
    // what it mostly is: ten regions by six centuries of counted data against
    // one syllable pool. Opening on Fantasy made the first screen the smaller
    // half of the app and hid the region and century controls behind a
    // switch, so the work of the last several months was invisible until you
    // changed a select you had no reason to touch.
    render(<Home />);

    expect((screen.getByLabelText("Setting") as HTMLSelectElement).value).toBe(
      "realistic"
    );
    expect(screen.getByLabelText("Region")).toBeInTheDocument();
    expect(screen.getByLabelText("Century")).toBeInTheDocument();
  });

  it("offers the centuries in order, with no gap between 1800 and 1900", () => {
    // The grid used to run ...1550–1800 and then jump to the 20th century,
    // whose cells are people born from 1900. A character born in 1850 — the
    // Wild West, the Victorians, Meiji, the Tanzimat — could not be generated
    // in any region at all.
    render(<Home />);

    const centuries = screen.getByLabelText("Century") as HTMLSelectElement;
    expect(Array.from(centuries.options).map((option) => option.value)).toEqual([
      "",
      "600_1100",
      "1100_1300",
      "1300_1550",
      "1550_1800",
      "1800_1900",
      "20th_century",
      "21st_century",
    ]);
  });

  it("picks the count from a list instead of a typed number", () => {
    // A number input cannot be used on a phone. It has no spinner arrows
    // there, and the value was clamped on every keystroke, so deleting the
    // single digit snapped it straight back to 1: typing 7 went 5 -> 1 -> 17
    // -> 10, and every attempt ended at a bound. Ten discrete values belong in
    // a list, which is also what the other four controls on the screen are.
    render(<Home />);

    const countSelect = screen.getByLabelText("Count") as HTMLSelectElement;
    expect(countSelect.tagName).toBe("SELECT");
    expect(Array.from(countSelect.options).map((option) => option.value)).toEqual(
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
    );
    expect(countSelect.value).toBe("5");
  });

  it("generates exactly the requested count of names and switches the button to 'New names'", () => {
    render(<Home />);

    const countInput = screen.getByLabelText("Count");
    fireEvent.change(countInput, { target: { value: "7" } });

    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(7);
    expect(screen.getAllByRole("button", { name: "New names" })[0]).toBeInTheDocument();
  });

  it("regenerates a new batch when clicking 'New names', keeping the chosen filters", () => {
    render(<Home />);

    const settingSelect = screen.getByLabelText("Setting") as HTMLSelectElement;
    fireEvent.change(settingSelect, { target: { value: "realistic" } });

    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    const firstBatch = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map(nameIn);

    fireEvent.click(screen.getAllByRole("button", { name: "New names" })[0]);
    const secondBatch = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map(nameIn);

    expect(settingSelect.value).toBe("realistic");
    expect(secondBatch).not.toEqual(firstBatch);
  });

  it("respects the gender filter end-to-end through the UI", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    // One race, so that the pools to check against are known.
    fireEvent.change(screen.getByLabelText("Race"), { target: { value: "elvish" } });
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "female" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    const names = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map(nameIn);

    // Checked against the female pools themselves rather than a list of
    // "male-only prefixes": that list claimed "Ar" was male, but the curated
    // female pool contains Arima, so the assertion failed at random whenever
    // that name came up.
    const femaleFirstNames = new Set([
      ...fantasyRealNames.female,
      ...fantasyDataset.female.prefixes.flatMap((prefix) =>
        fantasyDataset.female.suffixes.map((suffix) => `${prefix}${suffix}`)
      ),
    ]);

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(femaleFirstNames).toContain(name?.split(" ")[0]);
    }
  });

  it("shows region and century selects only when 'Realistic' is chosen", () => {
    render(<Home />);

    expect(screen.getByLabelText("Region")).toBeInTheDocument();
    expect(screen.getByLabelText("Century")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });

    expect(screen.queryByLabelText("Region")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Century")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });

    expect(screen.getByLabelText("Region")).toBeInTheDocument();
    expect(screen.getByLabelText("Century")).toBeInTheDocument();
  });

  it("restricts generated names to the chosen realistic region", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "north_america" } });
    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "20th_century" } });
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "male" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    const names = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map(nameIn);

    // Taken from the dataset rather than copied: an inline literal here went
    // stale the moment the pool grew.
    const northAmericaMaleNames = realisticDataset.north_america_20th_century.male.map(
      (entry) => entry.name
    );

    for (const name of names) {
      const firstName = name?.split(" ")[0];
      expect(northAmericaMaleNames).toContain(firstName);
      expect(name?.includes(" ")).toBe(true);
    }
  });

  it("shows title/nickname checkboxes for both remaining settings", () => {
    render(<Home />);

    // The page opens on realistic.
    expect(screen.getByText("Include title")).toBeInTheDocument();
    expect(screen.getByText("Include nickname")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    expect(screen.getByText("Include title")).toBeInTheDocument();
    expect(screen.getByText("Include nickname")).toBeInTheDocument();
  });

  it("includes a title and nickname in generated names when both checkboxes are checked", () => {
    render(<Home />);

    // Fantasy, explicitly. This test reads the epithet off the string, and
    // only fantasy puts one on every name: a realistic period whose byname is
    // already descriptive skips the nickname rather than stacking "the Red
    // the Wise" (see buildRealisticName). While the page opened on fantasy
    // the test passed without saying so, and it went flaky the moment the
    // default moved to realistic.
    fireEvent.change(screen.getByLabelText("Setting"), {
      target: { value: "fantasy" },
    });
    // One race as well: each has compounds of its own, and the human ones
    // follow the realistic rules above.
    fireEvent.change(screen.getByLabelText("Race"), { target: { value: "elvish" } });
    fireEvent.click(screen.getByLabelText("Include title"));
    fireEvent.click(screen.getByLabelText("Include nickname"));
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    const names = within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map(nameIn);
    const { stems, heads, joiner } = fantasyRegisterBynames.elvish.compound;

    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      // Title is the first word. The nickname is one of two shapes: the
      // epithet "the X", or a compound like "Storm-Helm" — the two split the
      // draw evenly, so the check has to accept either.
      const hasEpithet = name.includes(" the ");
      const last = name.split(" ").at(-1);
      const hasCompound = stems.some((stem) =>
        heads.some((head) => last === `${stem}${joiner}${head}`)
      );
      expect(hasEpithet || hasCompound, name).toBe(true);
    }
  });

  it("disables region/century options that have no data for the other filter", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });

    const option = (label: string, text: string) =>
      within(screen.getByLabelText(label)).getByRole("option", { name: text }) as HTMLOptionElement;

    // Nothing selected yet — every option is available.
    expect(option("Century", "1300–1550").disabled).toBe(false);
    expect(option("Region", "North America").disabled).toBe(false);

    // North America has a 19th, a 20th and a 21st century and nothing before
    // them — the 1550-1800 band is measured and coming, the three earlier
    // ones are not. Central Asia used to be the example here, the last region
    // with one cell of six, and now has all six.
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "north_america" } });
    expect(option("Century", "1300–1550").disabled).toBe(true);
    expect(option("Century", "20th century").disabled).toBe(false);
    expect(option("Century", "21st century").disabled).toBe(false);
    expect(option("Century", "Any").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "central_asia" } });
    expect(option("Century", "1300–1550").disabled).toBe(false);
    expect(option("Century", "20th century").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "1300_1550" } });
    expect(option("Region", "India").disabled).toBe(false);
    expect(option("Region", "Central Asia").disabled).toBe(false);
    expect(option("Region", "North America").disabled).toBe(true);
    expect(option("Region", "Western Europe").disabled).toBe(false);
    expect(option("Region", "Any").disabled).toBe(false);
  });

  it("offers Any first among the genders, and no Neutral at all", () => {
    // "Any" is a property of the request, like Any region and Any century:
    // it lifts the filter. "Neutral" was a property of the fund — a separate
    // unisex pool — and the two are not the same promise, so the item is
    // replaced rather than renamed. Male stays the default.
    render(<Home />);

    const genders = screen.getByLabelText("Gender") as HTMLSelectElement;
    expect(Array.from(genders.options).map((option) => option.value)).toEqual([
      "any",
      "male",
      "female",
    ]);
    expect(Array.from(genders.options).map((option) => option.text)).toEqual([
      "Any",
      "Male",
      "Female",
    ]);
    expect(genders.value).toBe("male");
  });

  it("keeps Any lit wherever a cell has names, and darkens it where none has", () => {
    // What used to be measured here was the neutral pool being absent before
    // the 19th century. Any asks a different question — does this cell hold
    // any names at all — so the pre-modern centuries stay available and only
    // the nine genuinely empty cells go dark.
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });

    const option = (label: string, text: string) =>
      within(screen.getByLabelText(label)).getByRole("option", { name: text }) as HTMLOptionElement;

    expect(option("Gender", "Any").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "600_1100" } });
    expect(option("Gender", "Any").disabled).toBe(false);
    expect(option("Gender", "Male").disabled).toBe(false);
    expect(option("Gender", "Female").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "1300_1550" } });
    expect(option("Gender", "Any").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "21st_century" } });
    expect(option("Gender", "Any").disabled).toBe(false);

    // Sub-Saharan Africa before 1800 is one of the nine empty cells: no male
    // names, no female names, so nothing for Any to lift a filter on either.
    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "600_1100" } });
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "subsaharan_africa" } });
    expect(option("Gender", "Any").disabled).toBe(true);
    expect(option("Gender", "Male").disabled).toBe(true);
    expect(option("Gender", "Female").disabled).toBe(true);
  });

  it("leaves the centuries open once Any is chosen, bar the empty cells", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "any" } });

    const option = (label: string, text: string) =>
      within(screen.getByLabelText(label)).getByRole("option", { name: text }) as HTMLOptionElement;

    expect(option("Century", "600–1100").disabled).toBe(false);
    expect(option("Century", "1300–1550").disabled).toBe(false);
    expect(option("Century", "20th century").disabled).toBe(false);
    expect(option("Century", "21st century").disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "north_america" } });
    expect(option("Century", "1300–1550").disabled).toBe(true);
    expect(option("Century", "1550–1800").disabled).toBe(false);
  });

  it("keeps every gender available for Fantasy", () => {
    render(<Home />);

    const option = (label: string, text: string) =>
      within(screen.getByLabelText(label)).getByRole("option", { name: text }) as HTMLOptionElement;

    expect(option("Gender", "Any").disabled).toBe(false);
    expect(option("Gender", "Male").disabled).toBe(false);
    expect(option("Gender", "Female").disabled).toBe(false);
  });

  it("clears region and century when the setting changes", () => {
    // Otherwise they survive a trip through Fantasy and come back paired
    // with a gender their period cannot serve: pick 600-1100 + Male in a
    // region that has nothing there, switch to Fantasy, pick another gender,
    // come back, and the screen would claim a combination it cannot generate.
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "600_1100" } });
    expect((screen.getByLabelText("Century") as HTMLSelectElement).value).toBe("600_1100");

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "any" } });
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });

    expect((screen.getByLabelText("Century") as HTMLSelectElement).value).toBe("");
    expect((screen.getByLabelText("Region") as HTMLSelectElement).value).toBe("");

    const any = within(screen.getByLabelText("Gender")).getByRole("option", {
      name: "Any",
    }) as HTMLOptionElement;
    expect(any.disabled).toBe(false);
  });
  it("показывает селектор регистра и только прошедшие порог регистры", () => {
    // Фаза 5 открыла селектор двумя человеческими регистрами: у них за спиной
    // посчитанные реалистичные ячейки, 341 и 279 различных имён. Фаза 3
    // добавила к ним все шесть выдуманных (v0.32.0 – v0.35.0), не тронув этот
    // экран: список он берёт из данных.
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    const register = screen.getByLabelText("Race");
    const options = Array.from(
      register.querySelectorAll("option"),
      (option) => option.value
    );
    expect(options).toEqual(["", ...offeredFantasyCultures]);
    expect(options).toContain("human_north");
    expect(options).toContain("elvish");
    expect(options).toContain("orcish");
    expect(options).toHaveLength(9);
  });

  it("генерирует по выбранному регистру", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    fireEvent.change(screen.getByLabelText("Race"), {
      target: { value: "human_north" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0);
  });
});

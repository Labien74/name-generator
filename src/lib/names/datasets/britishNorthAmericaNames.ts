import evidence from "../data-import/british-north-america-names.json";

/**
 * The English-speaking colonies that did not become the United States:
 * Nova Scotia, Newfoundland, St John's Island, New Brunswick, Quebec's
 * merchants, Upper Canada and the Hudson's Bay posts, up to 1800.
 *
 * `british_america` stays the row of the United States. Many words are shared,
 * because the people were: New England planters and loyalists brought them. But
 * every word here has a bearer recorded north of the border by 1800 — the
 * value beside it in the JSON — and none is copied from the American list.
 */
export const britishNorthAmericaNames = {
  male: Object.keys(evidence.male),
  female: Object.keys(evidence.female),
};

export const britishNorthAmericaSurnames = Object.keys(evidence.surnames);

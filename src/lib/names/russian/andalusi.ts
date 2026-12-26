import { given, surnames, titles } from "./andalusiWords";
import { dictionary } from "./compose";
import type { RussianLanguage } from "./realistic";

/** «Сын» и «дочь» по-арабски и по-еврейски; имя отца после них не склоняется. */
const CHILD_OF = dictionary("ibn=ибн, bint=бинт, ben=бен, bat=бат");

export const andalusi: RussianLanguage = {
  given: (latin) => given.get(latin),
  surname: (latin) => surnames.get(latin),
  byname: (rule, [father, latin]) => {
    if (rule !== "patronymic") return undefined;
    const child = CHILD_OF.get(latin.slice(0, -father.length).trim());
    const name = given.get(father);
    return child && name && `${child} ${name}`;
  },
  title: (latin) => titles.get(latin),
};

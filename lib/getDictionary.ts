const dictionaries = {
  en: () => import("../dictionaries/en.json").then((module) => module.default),
  am: () => import("../dictionaries/am.json").then((module) => module.default),
  ar: () => import("../dictionaries/ar.json").then((module) => module.default),
};

export const getDictionary = async (locale: "en" | "am" | "ar") => {
  return dictionaries[locale]?.() ?? dictionaries.en();
};

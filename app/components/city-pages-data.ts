export type CityTheme = "fertility" | "pain" | "sleep" | "insurance";
export type CityName = "Herndon" | "Reston" | "Sterling" | "Ashburn";

export type CityPageEntry = {
  theme: CityTheme;
  city: CityName;
  slug: string;
  label: string;
  note: string;
};

const cityNotes: Record<CityName, string> = {
  Herndon: "Right here in Herndon, on Carlisle Drive off Elden Street, with Sunday appointments.",
  Reston: "About 10 minutes from Reston Town Center, with Sunday appointments.",
  Sterling: "About 12–15 minutes from Cascades, Potomac Falls, and Sterling Park.",
  Ashburn: "About 15–20 minutes from Brambleton, Broadlands, and One Loudoun.",
};

const themes: { theme: CityTheme; slugPrefix: string; labelPrefix: string }[] = [
  { theme: "fertility", slugPrefix: "/fertility-acupuncture", labelPrefix: "Fertility acupuncture" },
  { theme: "pain", slugPrefix: "/acupuncture-for-pain", labelPrefix: "Acupuncture for pain" },
  { theme: "sleep", slugPrefix: "/acupuncture-for-sleep", labelPrefix: "Acupuncture for sleep" },
  { theme: "insurance", slugPrefix: "/acupuncture-insurance", labelPrefix: "Acupuncture insurance" },
];

const cities: CityName[] = ["Herndon", "Reston", "Sterling", "Ashburn"];

export const cityPages: CityPageEntry[] = themes.flatMap(({ theme, slugPrefix, labelPrefix }) =>
  cities.map((city) => ({
    theme,
    city,
    slug: `${slugPrefix}-${city.toLowerCase()}-va`,
    label: `${labelPrefix} ${city === "Herndon" ? "in" : "near"} ${city}, VA`,
    note: cityNotes[city],
  })),
);

export function relatedCityPages(theme: CityTheme, city: CityName, slug: string) {
  return {
    sameTheme: cityPages.filter((page) => page.theme === theme && page.slug !== slug),
    sameCity: cityPages.filter((page) => page.city === city && page.slug !== slug),
  };
}

export type CategoryId =
  | "allrounder"
  | "geography"
  | "nature"
  | "space"
  | "tech"
  | "sports"
  | "food"
  | "science"
  | "money"
  | "history"
  | "everyday";

export type Question = {
  id: string;
  category: Exclude<CategoryId, "allrounder">;
  prompt: string;
  answer: number;
  unit: string;
  napkin: string;
  source: string;
};

export const CATEGORIES: {
  id: CategoryId;
  label: string;
  blurb: string;
}[] = [
  {
    id: "allrounder",
    label: "Allrounder",
    blurb: "Three random questions from every category.",
  },
  {
    id: "geography",
    label: "Geography",
    blurb: "Countries, cities, areas, and densities.",
  },
  {
    id: "nature",
    label: "Nature",
    blurb: "Rivers, mountains, lakes, and living things.",
  },
  {
    id: "space",
    label: "Space",
    blurb: "Planets, light-time, and cosmic scale.",
  },
  {
    id: "tech",
    label: "Tech",
    blurb: "Buildings, bridges, gadgets, and the net.",
  },
  {
    id: "sports",
    label: "Sports",
    blurb: "Stadiums, rules, and Olympic specs.",
  },
  {
    id: "food",
    label: "Food",
    blurb: "Calories, cups, and kitchen constants.",
  },
  {
    id: "science",
    label: "Science",
    blurb: "Constants, atoms, and the human body.",
  },
  {
    id: "money",
    label: "Money",
    blurb: "GDP, markets, and currency math.",
  },
  {
    id: "history",
    label: "History",
    blurb: "Years that reshaped the world.",
  },
  {
    id: "everyday",
    label: "Everyday",
    blurb: "Units, time, and napkin conversions.",
  },
];

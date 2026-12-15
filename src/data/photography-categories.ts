export const photographyCategories = [
  { id: "food", label: "Food + Product", heading: "Food + Product Photography" },
  { id: "brand", label: "Brand + Lifestyle", heading: "Brand + Lifestyle Photography" },
  { id: "portraits", label: "Headshots + Portraits", heading: "Headshots + Portraits" },
  { id: "property", label: "Property", heading: "Premium Property Photography" },
  { id: "stage", label: "Stage + Performance", heading: "Stage + Performance Photography" },
] as const;

export type PhotographyCategory = (typeof photographyCategories)[number]["id"];

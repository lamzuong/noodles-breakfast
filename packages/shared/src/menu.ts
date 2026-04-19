export type DishSize = {
  labelVi: string;
  labelEn: string;
  priceVnd: number;
};

export type MenuItem = {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  descriptionVi: string;
  descriptionEn: string;
  priceVnd: number;
  sizes?: DishSize[] | null;
  imageUrl: string;
  tags?: string[];
  prepTimeMin?: number | null;
  ingredientVi?: string | null;
  ingredientEn?: string | null;
  caloriesKcal?: number | null;
  available: boolean;
  sortOrder: number;
};

export type NavLink = {
  label: string;
  href: string;
};

export type ImageCard = {
  title: string;
  description: string;
  image: string;
  imageFit?: "contain" | "cover";
  href: string;
};

export type FeaturedProduct = {
  name: string;
  category: string;
  image: string;
  href: string;
  brand?: string;
  summary?: string;
  specifications?: { label: string; value: string }[];
};

export type ProductRange = {
  title: string;
  description: string;
  category: string;
  productCount: number;
  href: string;
  icon: "steam" | "valve" | "automation";
};

export type Article = {
  category: string;
  date: string;
  title: string;
  image: string;
  href: string;
};

export type MenuItem = {
  name: string;
  desc: string;
  price: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isNew?: boolean;
};

export type MenuSection = {
  title: string;
  note?: string;
  accent: string;
  items: MenuItem[];
  icon: string;
  category: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  icon: string;
};

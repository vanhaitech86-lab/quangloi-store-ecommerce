export type FallbackImageKind =
  | 'laptop'
  | 'pc'
  | 'monitor'
  | 'gpu'
  | 'component'
  | 'apple'
  | 'gear'
  | 'printer'
  | 'storage'
  | 'cooling'
  | 'network';

export interface ProductSpecPill {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  subCategory?: string;
  brand: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  img: string;
  fallbackKind: FallbackImageKind;
  stock: 'Còn hàng' | 'Đặt hàng' | 'Hết hàng';
  origin?: string;
  specSummary?: string;
  rating: number;
  reviews: number;
  promoCount?: number;
  promos?: string[];
  isNew?: boolean;
  isFlashSale?: boolean;
  flashRemaining?: number;
  flashSpecs?: ProductSpecPill[];
  specs?: { key: string; value: string }[];
  bestsellerTabs?: string[];
}

export interface MegaMenuLink {
  label: string;
  catId?: string;
  query?: string;
  isNew?: boolean;
}

export interface MegaMenuCol {
  title: string;
  isNew?: boolean;
  links: MegaMenuLink[];
}

export interface CategoryItem {
  id: string;
  name: string;
  iconKey: string;
  megaMenu: MegaMenuCol[];
}

export interface CategoryBlockConfig {
  id: string;
  title: string;
  categoryId: string;
  subLinks: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  type: 'promo' | 'featured';
  date: string;
  img: string;
  summary: string;
  content: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ActiveModal =
  | null
  | { type: 'product'; product: Product }
  | { type: 'cart' }
  | { type: 'compare' }
  | { type: 'pc-builder' }
  | { type: 'auth'; mode: 'login' | 'register' }
  | { type: 'warranty' }
  | { type: 'showrooms' }
  | { type: 'about' }
  | { type: 'policy'; title: string; body: string[] }
  | { type: 'article'; article: NewsArticle }
  | { type: 'quick-quote'; product?: Product };

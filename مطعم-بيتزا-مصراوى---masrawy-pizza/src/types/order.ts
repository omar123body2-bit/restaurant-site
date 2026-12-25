export type MenuCategory = 'all' | 'italian' | 'eastern' | 'pasta_crepe' | 'sides_drinks';

export interface SizeOption {
  id: string;
  label: string;
  price: number;
  detail?: string;
}

export interface CrustOption {
  id: string;
  label: string;
  extraPrice: number;
}

export interface ExtraTopping {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  englishName: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  description: string;
  ingredients: string[];
  image?: string;
  imageCropClass?: string;
  featured?: boolean;
  isSignature?: boolean;
  noteTag?: string;
  customizablePizza?: boolean;
  sizes: SizeOption[];
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  image?: string;
  sizeLabel: string;
  crustLabel?: string;
  extras: ExtraTopping[];
  notes: string;
  unitPrice: number;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  orderNote: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  fulfillment: FulfillmentType;
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerDetails;
  whatsappMessage: string;
}

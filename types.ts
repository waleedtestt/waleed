
export enum OrderStatus {
  PENDING = 'قيد الانتظار',
  ACCEPTED = 'مقبول',
  SHIPPING = 'قيد التوصيل',
  DELIVERED = 'تم التسليم',
  REJECTED = 'مرفوض'
}

export interface SizeStock {
  size: string;
  quantity: number;
}

export interface Product {
  id?: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  categories: string[];
  tags: string[];
  images: string[]; // Support multiple images
  sizes: SizeStock[];
  isNew?: boolean;
  isBestSeller?: boolean;
  rating?: number;
  created_at?: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  cartQuantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  city: string;
  address: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
}

export interface Coupon {
  id?: string;
  code: string;
  discount: number;
  type: 'percent' | 'fixed';
  usageLimit: number;
  usageCount: number;
  expiryDate: string;
  isActive: boolean;
}

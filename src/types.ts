export interface Creator {
  name: string;
  bio: string;
  image: string;
  location: string;
  businessName: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  creator: Creator;
  category: 'mode' | 'alimentation' | 'artisanat' | 'technologie';
  image: string;
  description: string;
  retailPrice: number; // in FCFA (XOF or XAF)
  wholesalePrice: number; // in FCFA (reduced price for bulk)
  wholesaleMinQty: number; // minimum quantity to get the wholesale price
  stock: number;
  rating: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isWholesale: boolean; // whether they bought it in wholesale mode
}

export type PaymentMethod = 'orange_money' | 'mtn_momo' | 'wave' | 'tmoney' | 'moov' | 'mobicash' | 'airtel_money' | 'card';

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    isWholesale: boolean;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentDetails: {
    phoneNumber?: string;
    cardNumber?: string;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerCountry: string;
}

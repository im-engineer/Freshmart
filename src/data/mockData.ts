export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  emoji: string;
  organic: boolean;
  freshness: number;
  harvestDate: string;
  origin: string;
  stock: number;
  vendorId: string;
  vendorName: string;
  nutrition: {
    calories: number;
    protein: number;
    fiber: number;
  };
  recipes: string[];
}

export interface Order {
  id: string;
  customerId: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    emoji: string;
  }[];
  total: number;
  status: 'pending' | 'confirmed' | 'out-for-delivery' | 'delivered' | 'cancelled';
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  orderDate: string;
  deliveryDate?: string;
  deliverySlot: string;
  address: string;
}

export interface DeliveryTask {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  amount: number;
  status: 'available' | 'accepted' | 'picked-up' | 'delivered';
  distance: number;
  earnings: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Fresh Spinach',
    category: 'Leafy Vegetables',
    price: 40,
    unit: 'kg',
    image: '',
    emoji: '🥬',
    organic: true,
    freshness: 98,
    harvestDate: '2026-02-10',
    origin: 'Punjab',
    stock: 150,
    vendorId: 'v1',
    vendorName: 'Green Farm Co.',
    nutrition: { calories: 23, protein: 2.9, fiber: 2.2 },
    recipes: ['Palak Paneer', 'Spinach Soup', 'Green Smoothie']
  },
  {
    id: '2',
    name: 'Organic Carrot',
    category: 'Root Vegetables',
    price: 60,
    unit: 'kg',
    image: '',
    emoji: '🥕',
    organic: true,
    freshness: 95,
    harvestDate: '2026-02-09',
    origin: 'Himachal Pradesh',
    stock: 200,
    vendorId: 'v1',
    vendorName: 'Green Farm Co.',
    nutrition: { calories: 41, protein: 0.9, fiber: 2.8 },
    recipes: ['Carrot Halwa', 'Carrot Soup', 'Carrot Salad']
  },
  {
    id: '3',
    name: 'Broccoli',
    category: 'Exotic Vegetables',
    price: 120,
    unit: 'kg',
    image: '',
    emoji: '🥦',
    organic: true,
    freshness: 97,
    harvestDate: '2026-02-11',
    origin: 'Maharashtra',
    stock: 80,
    vendorId: 'v2',
    vendorName: 'Organic Valley',
    nutrition: { calories: 34, protein: 2.8, fiber: 2.6 },
    recipes: ['Broccoli Stir Fry', 'Broccoli Soup', 'Roasted Broccoli']
  },
  {
    id: '4',
    name: 'Sweet Corn',
    category: 'Exotic Vegetables',
    price: 50,
    unit: 'kg',
    image: '',
    emoji: '🌽',
    organic: false,
    freshness: 94,
    harvestDate: '2026-02-10',
    origin: 'Karnataka',
    stock: 120,
    vendorId: 'v2',
    vendorName: 'Organic Valley',
    nutrition: { calories: 86, protein: 3.2, fiber: 2.7 },
    recipes: ['Corn Curry', 'Sweet Corn Soup', 'Corn Salad']
  },
  {
    id: '5',
    name: 'Tomatoes',
    category: 'Vegetables',
    price: 35,
    unit: 'kg',
    image: '',
    emoji: '🍅',
    organic: true,
    freshness: 96,
    harvestDate: '2026-02-11',
    origin: 'Maharashtra',
    stock: 250,
    vendorId: 'v1',
    vendorName: 'Green Farm Co.',
    nutrition: { calories: 18, protein: 0.9, fiber: 1.2 },
    recipes: ['Tomato Curry', 'Tomato Soup', 'Salad']
  },
  {
    id: '6',
    name: 'Capsicum',
    category: 'Exotic Vegetables',
    price: 80,
    unit: 'kg',
    image: '',
    emoji: '🫑',
    organic: true,
    freshness: 93,
    harvestDate: '2026-02-09',
    origin: 'Punjab',
    stock: 100,
    vendorId: 'v2',
    vendorName: 'Organic Valley',
    nutrition: { calories: 20, protein: 0.9, fiber: 1.7 },
    recipes: ['Capsicum Masala', 'Stuffed Capsicum', 'Stir Fry']
  },
  {
    id: '7',
    name: 'Cauliflower',
    category: 'Vegetables',
    price: 45,
    unit: 'kg',
    image: '',
    emoji: '🥬',
    organic: true,
    freshness: 95,
    harvestDate: '2026-02-10',
    origin: 'Haryana',
    stock: 180,
    vendorId: 'v1',
    vendorName: 'Green Farm Co.',
    nutrition: { calories: 25, protein: 1.9, fiber: 2.5 },
    recipes: ['Gobi Manchurian', 'Aloo Gobi', 'Cauliflower Rice']
  },
  {
    id: '8',
    name: 'Cucumber',
    category: 'Vegetables',
    price: 30,
    unit: 'kg',
    image: '',
    emoji: '🥒',
    organic: false,
    freshness: 97,
    harvestDate: '2026-02-11',
    origin: 'Karnataka',
    stock: 200,
    vendorId: 'v2',
    vendorName: 'Organic Valley',
    nutrition: { calories: 16, protein: 0.7, fiber: 0.5 },
    recipes: ['Cucumber Salad', 'Raita', 'Juice']
  },
];

export const orders: Order[] = [
  {
    id: 'ORD001',
    customerId: 'c1',
    items: [
      { productId: '1', productName: 'Fresh Spinach', quantity: 2, price: 40, emoji: '🥬' },
      { productId: '2', productName: 'Organic Carrot', quantity: 1, price: 60, emoji: '🥕' },
    ],
    total: 140,
    status: 'delivered',
    deliveryPartnerId: 'd1',
    deliveryPartnerName: 'Rahul Sharma',
    orderDate: '2026-02-08',
    deliveryDate: '2026-02-08',
    deliverySlot: '6:00 PM - 8:00 PM',
    address: '123 Green Street, Bangalore'
  },
  {
    id: 'ORD002',
    customerId: 'c1',
    items: [
      { productId: '3', productName: 'Broccoli', quantity: 1, price: 120, emoji: '🥦' },
    ],
    total: 120,
    status: 'out-for-delivery',
    deliveryPartnerId: 'd1',
    deliveryPartnerName: 'Rahul Sharma',
    orderDate: '2026-02-11',
    deliverySlot: '4:00 PM - 6:00 PM',
    address: '123 Green Street, Bangalore'
  },
];

export const deliveryTasks: DeliveryTask[] = [
  {
    id: 'DT001',
    orderId: 'ORD002',
    customerName: 'John Doe',
    address: '123 Green Street, Bangalore',
    amount: 120,
    status: 'picked-up',
    distance: 3.2,
    earnings: 50
  },
  {
    id: 'DT002',
    orderId: 'ORD003',
    customerName: 'Sarah Smith',
    address: '456 Park Avenue, Bangalore',
    amount: 280,
    status: 'available',
    distance: 5.1,
    earnings: 70
  },
  {
    id: 'DT003',
    orderId: 'ORD004',
    customerName: 'Mike Johnson',
    address: '789 Lake Road, Bangalore',
    amount: 190,
    status: 'available',
    distance: 2.8,
    earnings: 45
  },
];

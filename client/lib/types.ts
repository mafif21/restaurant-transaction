export type MenuCategory = "makanan" | "minuman";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  icon: string;
  color: string;
  image?: string;
};

export type RawMenuItem = {
  id: string;
  key: string;
  name: string;
  value: number;
  categoryId: string;
  createdAt: string;
};

export type CartItem = MenuItem & {
  quantity: number;
};

export type TransactionItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
  category: MenuCategory;
};

export type TransactionRecord = {
  transactionId: string;
  createdAt: string;
  items: TransactionItem[];
  totalQty: number;
  subtotal: number;
  paidAmount: number;
  changeAmount: number;
};

export type DailyTransactions = {
  date: string;
  restaurant: string;
  transactions: TransactionRecord[];
};

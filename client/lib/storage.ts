import { RESTAURANT_NAME } from "@/lib/constants";
import type { CartItem, DailyTransactions, TransactionRecord } from "@/lib/types";
import {
  generateTransactionId,
  getTodayDateString,
  getTransactionStorageKey,
} from "@/lib/utils";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getDailyTransactions(date = new Date()): DailyTransactions {
  const fallback: DailyTransactions = {
    date: getTodayDateString(date),
    restaurant: RESTAURANT_NAME,
    transactions: [],
  };

  if (!isBrowser()) {
    return fallback;
  }

  const raw = window.localStorage.getItem(getTransactionStorageKey(date));
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as DailyTransactions;
  } catch {
    return fallback;
  }
}

export function saveTransaction(items: CartItem[], paidAmount: number) {
  const now = new Date();
  const current = getDailyTransactions(now);
  const normalizedItems = items
    .filter((item) => item.quantity > 0)
    .map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
      category: item.category,
    }));

  const subtotal = normalizedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const totalQty = normalizedItems.reduce((sum, item) => sum + item.quantity, 0);
  const changeAmount = paidAmount - subtotal;

  const record: TransactionRecord = {
    transactionId: generateTransactionId(now),
    createdAt: now.toISOString(),
    items: normalizedItems,
    totalQty,
    subtotal,
    paidAmount,
    changeAmount,
  };

  const next: DailyTransactions = {
    ...current,
    transactions: [record, ...current.transactions],
  };

  if (isBrowser()) {
    window.localStorage.setItem(getTransactionStorageKey(now), JSON.stringify(next));
  }

  return record;
}

export function exportDailyTransactions() {
  const daily = getDailyTransactions();
  const blob = new Blob([JSON.stringify(daily, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${daily.date}-kusuma-rasa-transactions.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

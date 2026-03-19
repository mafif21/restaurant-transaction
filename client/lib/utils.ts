export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTodayDateString(date = new Date()) {
  return date.toISOString().split("T")[0];
}

export function getTransactionStorageKey(date = new Date()) {
  return `${getTodayDateString(date)}_kusuma_rasa_transactions`;
}

export function generateTransactionId(date = new Date()) {
  const stamp = date
    .toISOString()
    .replace(/[-:TZ.]/g, "")
    .slice(0, 14);
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KR-${stamp}-${random}`;
}

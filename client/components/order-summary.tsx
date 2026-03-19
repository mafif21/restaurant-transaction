"use client";

import type { CartItem } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";

type OrderSummaryProps = {
  items: CartItem[];
  subtotal: number;
  totalQty: number;
};

export function OrderSummary({ items, subtotal, totalQty }: OrderSummaryProps) {
  const orderedItems = items.filter((item) => item.quantity > 0);

  return (
    <section className="glass-panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="section-title">Ringkasan Pesanan</h2>
        <span className="rounded-full bg-base-300 px-3 py-1 text-xs font-semibold">
          {totalQty} item
        </span>
      </div>

      {orderedItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-base-300 px-4 py-10 text-center text-sm text-slate-500">
          Belum ada item dipilih.
        </div>
      ) : (
        <div className="space-y-3">
          {orderedItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl bg-base-200 px-4 py-3"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-slate-500">
                  {item.quantity} x {formatRupiah(item.price)}
                </p>
              </div>
              <p className="font-semibold">{formatRupiah(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 rounded-3xl bg-ink px-4 py-4 text-white">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>Subtotal</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xl font-semibold">
          <span>Total</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>
      </div>
    </section>
  );
}

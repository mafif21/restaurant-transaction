"use client";

import { Printer, X } from "lucide-react";

import type { TransactionRecord } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";

type TransactionDetailDialogProps = {
  transaction: TransactionRecord | null;
  onClose: () => void;
};

export function TransactionDetailDialog({
  transaction,
  onClose,
}: TransactionDetailDialogProps) {
  if (!transaction) {
    return null;
  }

  function printReceipt() {
    window.print();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-slate-950/45 p-4 md:items-center md:justify-center">
      <div className="glass-panel w-full max-w-xl p-5">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Detail Transaksi</p>
            <h3 className="text-xl font-semibold">{transaction.transactionId}</h3>
          </div>
          <button type="button" className="btn btn-ghost btn-circle btn-sm" onClick={onClose}>
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-3">
          {transaction.items.map((item) => (
            <div
              key={`${transaction.transactionId}-${item.id}`}
              className="flex items-center justify-between rounded-2xl bg-base-200 px-4 py-3"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-slate-500">
                  {item.quantity} x {formatRupiah(item.price)}
                </p>
              </div>
              <span className="font-semibold">{formatRupiah(item.subtotal)}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-2 rounded-3xl bg-ink px-4 py-4 text-white">
          <div className="flex items-center justify-between text-sm text-white/70">
            <span>Total Item</span>
            <span>{transaction.totalQty}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-white/70">
            <span>Subtotal</span>
            <span>{formatRupiah(transaction.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-white/70">
            <span>Bayar</span>
            <span>{formatRupiah(transaction.paidAmount)}</span>
          </div>
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Kembalian</span>
            <span>{formatRupiah(transaction.changeAmount)}</span>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button type="button" className="btn btn-primary flex-1 rounded-2xl" onClick={printReceipt}>
            <Printer className="size-4" />
            Print Struk
          </button>
          <button type="button" className="btn btn-outline flex-1 rounded-2xl" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { BanknoteArrowUp, ReceiptText } from "lucide-react";

import { QUICK_CASH_AMOUNTS } from "@/lib/constants";
import { formatRupiah } from "@/lib/utils";

type PaymentPanelProps = {
  paidAmount: number;
  subtotal: number;
  onPaidAmountChange: (amount: number) => void;
  onSubmit: () => void;
  disabled: boolean;
};

export function PaymentPanel({
  paidAmount,
  subtotal,
  onPaidAmountChange,
  onSubmit,
  disabled,
}: PaymentPanelProps) {
  const difference = paidAmount - subtotal;
  const isEnough = difference >= 0;

  return (
    <section className="glass-panel p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-500 text-white">
          <BanknoteArrowUp className="size-5" />
        </div>
        <div>
          <h2 className="section-title">Pembayaran</h2>
          <p className="text-sm text-slate-500">Hitung kurang, pas, atau kembalian otomatis.</p>
        </div>
      </div>

      <label className="form-control">
        <span className="mb-2 text-sm font-medium">Nominal Bayar</span>
        <input
          type="number"
          min={0}
          value={paidAmount || ""}
          onChange={(event) => onPaidAmountChange(Number(event.target.value))}
          placeholder="Masukkan nominal"
          className="input input-bordered w-full rounded-2xl text-base"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {QUICK_CASH_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            className="btn btn-outline rounded-2xl"
            onClick={() => onPaidAmountChange(amount)}
          >
            {formatRupiah(amount)}
          </button>
        ))}
      </div>

      <div
        className={`mt-5 rounded-3xl px-4 py-4 ${
          isEnough ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
        }`}
      >
        <div className="flex items-center justify-between text-sm">
          <span>Total Tagihan</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>Nominal Bayar</span>
          <span>{formatRupiah(paidAmount)}</span>
        </div>
        <div className="mt-3 border-t border-current/15 pt-3 text-lg font-semibold">
          {difference === 0 && "Pembayaran pas"}
          {difference > 0 && `Kembalian ${formatRupiah(difference)}`}
          {difference < 0 && `Kurang ${formatRupiah(Math.abs(difference))}`}
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary mt-5 w-full rounded-2xl text-base text-white"
        onClick={onSubmit}
        disabled={disabled}
      >
        <ReceiptText className="size-4" />
        Submit Transaksi
      </button>
    </section>
  );
}

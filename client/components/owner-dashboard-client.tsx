"use client";

import {
  ArrowLeftRight,
  Download,
  LogOut,
  Package,
  ReceiptText,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { StatCard } from "@/components/stat-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { TransactionDetailDialog } from "@/components/transaction-detail-dialog";
import { logoutOwner, isOwnerAuthenticated } from "@/lib/auth";
import type { DailyTransactions, TransactionRecord } from "@/lib/types";
import { exportDailyTransactions, getDailyTransactions } from "@/lib/storage";
import { formatRupiah } from "@/lib/utils";

export function OwnerDashboardClient() {
  const [ready, setReady] = useState(false);
  const [daily, setDaily] = useState<DailyTransactions | null>(null);
  const [selected, setSelected] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    if (!isOwnerAuthenticated()) {
      window.location.href = "/owner/login";
      return;
    }

    setDaily(getDailyTransactions());
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    );
  }

  const transactions = daily?.transactions ?? [];
  const totalRevenue = transactions.reduce((sum, item) => sum + item.subtotal, 0);
  const totalItems = transactions.reduce((sum, item) => sum + item.totalQty, 0);

  function handleLogout() {
    logoutOwner();
    window.location.href = "/owner/login";
  }

  function handleExport() {
    exportDailyTransactions();
    toast.success("Data transaksi berhasil di-export.");
  }

  return (
    <>
      <main className="min-h-screen p-4 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <section className="glass-panel overflow-hidden p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-primary">Owner Dashboard</p>
                <h1 className="mt-2 text-3xl font-semibold">Ringkasan Kusuma Rasa Hari Ini</h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Pantau pemasukan, jumlah transaksi, dan detail pesanan harian dari localStorage.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ThemeToggle />
                <Link href="/" className="btn btn-ghost rounded-full">
                  Kembali ke Kasir
                </Link>
                <button type="button" className="btn btn-outline rounded-full" onClick={handleExport}>
                  <Download className="size-4" />
                  Export JSON
                </button>
                <button type="button" className="btn btn-primary rounded-full" onClick={handleLogout}>
                  <LogOut className="size-4" />
                  Logout
                </button>
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            <StatCard
              title="Total Transaksi"
              value={transactions.length.toString()}
              description="Jumlah order yang tersimpan hari ini."
              icon={ReceiptText}
            />
            <StatCard
              title="Total Pemasukan"
              value={formatRupiah(totalRevenue)}
              description="Akumulasi subtotal seluruh transaksi."
              icon={Wallet}
            />
            <StatCard
              title="Total Item"
              value={totalItems.toString()}
              description="Total item terjual dari semua pesanan."
              icon={Package}
            />
          </section>

          <section className="glass-panel p-5">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="section-title">Daftar Transaksi</h2>
                <p className="text-sm text-slate-500">Klik transaksi untuk melihat detail item.</p>
              </div>
            </div>

            {transactions.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-base-300 px-4 py-12 text-center text-slate-500">
                Belum ada transaksi tersimpan untuk hari ini.
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <button
                    key={transaction.transactionId}
                    type="button"
                    className="flex w-full items-center justify-between rounded-3xl bg-base-200 px-4 py-4 text-left transition hover:bg-base-300"
                    onClick={() => setSelected(transaction)}
                  >
                    <div>
                      <p className="font-semibold">{transaction.transactionId}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {new Date(transaction.createdAt).toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatRupiah(transaction.subtotal)}</p>
                      <p className="mt-1 flex items-center justify-end gap-1 text-sm text-slate-500">
                        <ArrowLeftRight className="size-4" />
                        {transaction.totalQty} item
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <TransactionDetailDialog transaction={selected} onClose={() => setSelected(null)} />
    </>
  );
}

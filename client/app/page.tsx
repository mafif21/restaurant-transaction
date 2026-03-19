"use client";

import { LayoutGrid, LoaderCircle, ShieldCheck, Soup, Wine } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { MenuCard } from "@/components/menu-card";
import { OrderSummary } from "@/components/order-summary";
import { PaymentPanel } from "@/components/payment-panel";
import { ThemeToggle } from "@/components/theme-toggle";
import type { CartItem, MenuCategory, MenuItem, RawMenuItem } from "@/lib/types";
import { saveTransaction } from "@/lib/storage";
import { formatRupiah } from "@/lib/utils";

const categoryOptions: Array<{ label: string; value: "all" | MenuCategory; icon: typeof LayoutGrid }> = [
  { label: "Semua", value: "all", icon: LayoutGrid },
  { label: "Makanan", value: "makanan", icon: Soup },
  { label: "Minuman", value: "minuman", icon: Wine },
];

export default function CashierPage() {
  const [menus, setMenus] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");
  const [loading, setLoading] = useState(true);
  const [paidAmount, setPaidAmount] = useState(0);

  useEffect(() => {
    let alive = true;

    async function loadMenus() {
      try {
        const response = await fetch("/data/menus.json");
        const data = (await response.json()) as RawMenuItem[];
        if (!alive) {
          return;
        }
        setMenus(
          data.map((item) => ({
            ...normalizeMenu(item),
            quantity: 0,
          })),
        );
      } catch {
        toast.error("Menu gagal dimuat.");
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    void loadMenus();

    return () => {
      alive = false;
    };
  }, []);

  const filteredMenus = useMemo(() => {
    if (activeCategory === "all") {
      return menus;
    }
    return menus.filter((item) => item.category === activeCategory);
  }, [activeCategory, menus]);

  const subtotal = menus.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQty = menus.reduce((sum, item) => sum + item.quantity, 0);

  function updateQuantity(id: string, nextQuantity: number) {
    setMenus((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, nextQuantity) } : item,
      ),
    );
  }

  function resetCart() {
    setMenus((current) => current.map((item) => ({ ...item, quantity: 0 })));
    setPaidAmount(0);
  }

  function handleSubmit() {
    if (totalQty === 0) {
      toast.error("Pilih minimal satu item sebelum submit.");
      return;
    }

    if (paidAmount < subtotal) {
      toast.error("Nominal pembayaran masih kurang.");
      return;
    }

    const orderedItems = menus.filter((item) => item.quantity > 0);
    const transaction = saveTransaction(orderedItems, paidAmount);
    toast.success(`Transaksi ${transaction.transactionId} berhasil disimpan.`);
    resetCart();
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="glass-panel overflow-hidden p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Kasir Restoran</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-5xl">Kusuma Rasa</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-500 md:text-base">
                Frontend kasir mobile-first dengan penyimpanan transaksi harian di localStorage.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-orange-100 px-3 py-1 font-medium text-orange-700">
                  {totalQty} item dipilih
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700">
                  Total {formatRupiah(subtotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ThemeToggle />
              <Link href="/owner/login" className="btn btn-primary rounded-full text-white">
                <ShieldCheck className="size-4" />
                Owner Login
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-6">
            <div className="glass-panel p-4">
              <div className="flex flex-wrap gap-2">
                {categoryOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={`btn rounded-full ${
                        activeCategory === option.value ? "btn-primary text-white" : "btn-outline"
                      }`}
                      onClick={() => setActiveCategory(option.value)}
                    >
                      <Icon className="size-4" />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {loading ? (
              <div className="glass-panel flex min-h-72 items-center justify-center">
                <div className="flex items-center gap-3 text-slate-500">
                  <LoaderCircle className="size-5 animate-spin" />
                  Memuat menu...
                </div>
              </div>
            ) : filteredMenus.length === 0 ? (
              <div className="glass-panel flex min-h-72 items-center justify-center text-slate-500">
                Tidak ada menu pada kategori ini.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                {filteredMenus.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                    onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
            <OrderSummary items={menus} subtotal={subtotal} totalQty={totalQty} />
            <PaymentPanel
              paidAmount={paidAmount}
              subtotal={subtotal}
              onPaidAmountChange={setPaidAmount}
              onSubmit={handleSubmit}
              disabled={totalQty === 0}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function normalizeMenu(item: RawMenuItem): MenuItem {
  const category = item.categoryId === "cat-drinks" ? "minuman" : "makanan";

  return {
    id: item.id,
    name: item.name,
    price: item.value,
    category,
    icon: getMenuIcon(item.key, category),
    color: getMenuColor(item.key, category),
  };
}

function getMenuIcon(key: string, category: MenuCategory) {
  if (category === "minuman") {
    if (key.includes("kopi")) {
      return "coffee";
    }
    return "drink";
  }

  if (key.includes("udang") || key.includes("cumi") || key.includes("kepiting")) {
    return "bowl";
  }

  if (key.includes("ayam") || key.includes("bebek") || key.includes("dara")) {
    return "grill";
  }

  return "plate";
}

function getMenuColor(key: string, category: MenuCategory) {
  if (category === "minuman") {
    if (key.includes("air")) {
      return "bg-sky-500";
    }
    if (key.includes("jeruk")) {
      return "bg-cyan-500";
    }
    return "bg-teal-500";
  }

  if (key.includes("kepiting") || key.includes("udang") || key.includes("cumi")) {
    return "bg-rose-500";
  }

  if (key.includes("ayam") || key.includes("bebek") || key.includes("dara")) {
    return "bg-amber-600";
  }

  if (key.includes("nasi")) {
    return "bg-yellow-500";
  }

  return "bg-orange-500";
}

"use client";

import { Beef, Coffee, CupSoda, Soup, UtensilsCrossed } from "lucide-react";

import type { CartItem } from "@/lib/types";
import { cn, formatRupiah } from "@/lib/utils";

const iconMap = {
  bowl: Soup,
  drink: CupSoda,
  coffee: Coffee,
  grill: Beef,
  plate: UtensilsCrossed,
};

type MenuCardProps = {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
};

export function MenuCard({ item, onIncrement, onDecrement }: MenuCardProps) {
  const Icon = iconMap[item.icon as keyof typeof iconMap] ?? UtensilsCrossed;

  return (
    <article
      className={cn(
        "glass-panel flex flex-col gap-4 p-4 transition-transform duration-200 hover:-translate-y-1",
        item.category === "makanan" ? "border-orange-200" : "border-teal-200",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl text-white shadow-lg",
            item.color,
          )}
        >
          <Icon className="size-6" />
        </div>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold capitalize",
            item.category === "makanan"
              ? "bg-orange-100 text-orange-700"
              : "bg-teal-100 text-teal-700",
          )}
        >
          {item.category}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="line-clamp-2 text-base font-semibold">{item.name}</h3>
        <p className="text-sm text-slate-500">{formatRupiah(item.price)}</p>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3">
        <button
          type="button"
          className="btn btn-circle btn-outline btn-sm"
          onClick={onDecrement}
          disabled={item.quantity === 0}
        >
          -
        </button>
        <div className="min-w-12 rounded-2xl bg-base-300 px-3 py-2 text-center text-lg font-bold">
          {item.quantity}
        </div>
        <button type="button" className="btn btn-circle btn-primary btn-sm text-white" onClick={onIncrement}>
          +
        </button>
      </div>
    </article>
  );
}

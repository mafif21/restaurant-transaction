import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export function StatCard({ title, value, description, icon: Icon }: StatCardProps) {
  return (
    <article className="glass-panel p-5">
      <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
        <Icon className="size-6" />
      </div>
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="mt-1 text-2xl font-semibold">{value}</h3>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </article>
  );
}

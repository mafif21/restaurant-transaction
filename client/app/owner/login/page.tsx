"use client";

import { LockKeyhole, UserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { ThemeToggle } from "@/components/theme-toggle";
import { loginOwner } from "@/lib/auth";

export default function OwnerLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    try {
      const success = loginOwner(username, password);
      if (!success) {
        toast.error("Username atau password salah.");
        return;
      }

      toast.success("Login owner berhasil.");
      window.location.href = "/owner/dashboard";
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <section className="glass-panel p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Owner Access</p>
          <h1 className="mt-2 text-3xl font-semibold">Login Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">
            Gunakan akun owner untuk melihat ringkasan transaksi harian.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="form-control">
              <span className="mb-2 text-sm font-medium">Username</span>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="atun"
                  className="input input-bordered w-full rounded-2xl pl-11"
                />
              </div>
            </label>

            <label className="form-control">
              <span className="mb-2 text-sm font-medium">Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="123"
                  className="input input-bordered w-full rounded-2xl pl-11"
                />
              </div>
            </label>

            <button type="submit" className="btn btn-primary w-full rounded-2xl" disabled={submitting}>
              {submitting ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="mt-5 rounded-3xl bg-base-200 px-4 py-4 text-sm text-slate-500">
            Demo credential: <span className="font-medium text-slate-700">atun / 123</span>
          </div>
        </section>

        <div className="text-center text-sm text-slate-500">
          <Link href="/" className="font-medium text-primary">
            Kembali ke halaman kasir
          </Link>
        </div>
      </div>
    </main>
  );
}

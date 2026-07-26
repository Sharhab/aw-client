"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";
import type { Shop } from "../types/shop";

type Category = {
  _id: string;
  key: string;
  title: string;
  isActive?: boolean;
};

function prettyKey(k?: string) {
  if (!k) return "";
  return k
    .replace(/_/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function StatChip({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "success" | "muted";
}) {
  const toneClass =
    tone === "success"
      ? "border-emerald-400/20 bg-emerald-500/15 text-emerald-300"
      : tone === "muted"
      ? "border-white/10 bg-white/5 text-gray-300"
      : "border-white/10 bg-white/10 text-white";

  return (
    <div className={`rounded-2xl border px-4 py-3 text-center ${toneClass}`}>
      <div className="text-lg font-extrabold">{value}</div>
      <div className="text-[11px] uppercase tracking-[0.2em] opacity-80">
        {label}
      </div>
    </div>
  );
}

export default function ShopsPage() {
  const [items, setItems] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return items;

    return items.filter((s) =>
      `${s.name ?? ""} ${s.description ?? ""}`.toLowerCase().includes(qq)
    );
  }, [items, q]);

  const counts = useMemo(() => {
    const open = filtered.filter((x) => x.isOpen).length;
    const closed = filtered.length - open;
    return { total: filtered.length, open, closed };
  }, [filtered]);

  async function loadCategories() {
    try {
      const res = await api.get("/admin/categories");
      const list: Category[] = Array.isArray(res.data) ? res.data : [];
      setCategories(list);
    } catch {
      setCategories([]);
    }
  }

  async function loadShops() {
    try {
      setErr(null);
      setLoading(true);

      const params: any = {};
      if (category) params.category = category;

      const res = await api.get("/admin/shops", { params });
      setItems(res.data || []);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to load shops");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadShops();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  async function onDelete(id: string) {
    const ok = confirm("Delete this shop?");
    if (!ok) return;

    try {
      await api.delete(`/admin/shops/${id}`);
      setItems((prev) => prev.filter((x) => x._id !== id));
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to delete");
    }
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_30%),linear-gradient(to_bottom_right,_#030712,_#0f172a,_#111827)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-transparent pointer-events-none" />

            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                  Auta Waziri Delivery
                </p>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Shops Management
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
                  Create and manage vendors inside categories, search shops
                  faster, and jump directly into each vendor menu.
                </p>
              </div>

              <div className="flex shrink-0">
                <Link
                  href="/shops/new"
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-950/40 transition hover:scale-[1.01] hover:from-fuchsia-500 hover:to-indigo-500"
                >
                  + New Shop
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatChip label="Total Shops" value={counts.total} />
            <StatChip label="Open Shops" value={counts.open} tone="success" />
            <StatChip label="Closed Shops" value={counts.closed} tone="muted" />
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="text-sm font-extrabold uppercase tracking-[0.2em] text-gray-300">
                Search
              </div>
              <p className="mt-2 text-sm text-gray-400">
                Find vendors by name or description.
              </p>

              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="e.g. sharha, kitchen..."
                className="mt-4 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
              />
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="text-sm font-extrabold uppercase tracking-[0.2em] text-gray-300">
                Category
              </div>
              <p className="mt-2 text-sm text-gray-400">
                Filter vendors by category key.
              </p>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-4 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
              >
                <option value="" className="bg-gray-900">
                  All categories
                </option>
                {categories
                  .filter((c) => c.isActive !== false)
                  .map((c) => (
                    <option key={c._id} value={c.key} className="bg-gray-900">
                      {c.title} ({c.key})
                    </option>
                  ))}
              </select>

              {categories.length === 0 && (
                <div className="mt-3 text-xs text-gray-500">
                  No categories loaded. If you just switched tenant, refresh.
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="text-sm font-extrabold uppercase tracking-[0.2em] text-gray-300">
                Actions
              </div>
              <p className="mt-2 text-sm text-gray-400">
                Refresh the list after changes.
              </p>

              <button
                onClick={() => {
                  loadCategories();
                  loadShops();
                }}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:scale-[1.01] hover:from-fuchsia-500 hover:to-indigo-500"
              >
                Refresh
              </button>

              {category && (
                <button
                  onClick={() => setCategory("")}
                  className="mt-3 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Clear category filter
                </button>
              )}
            </div>
          </div>

          {err && (
            <div className="mt-6 rounded-3xl border border-red-400/20 bg-red-500/10 px-5 py-4 text-red-100 backdrop-blur-xl">
              <div className="font-extrabold">Something went wrong</div>
              <div className="mt-1 text-sm text-red-100/80">{err}</div>
            </div>
          )}

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-white">Shops</h2>
              <p className="mt-1 text-sm text-gray-400">
                Manage vendors, edit details, delete records, or open each menu.
              </p>
            </div>

            {loading ? (
              <div className="grid gap-4 md:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="h-40 rounded-2xl bg-white/10" />
                    <div className="mt-3 h-4 w-28 rounded bg-white/10" />
                    <div className="mt-3 h-6 w-2/3 rounded bg-white/10" />
                    <div className="mt-3 h-4 w-full rounded bg-white/10" />
                    <div className="mt-2 h-4 w-1/2 rounded bg-white/10" />
                    <div className="mt-5 flex gap-2">
                      <div className="h-10 w-20 rounded-2xl bg-white/10" />
                      <div className="h-10 w-20 rounded-2xl bg-white/10" />
                      <div className="h-10 w-20 rounded-2xl bg-white/10" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-black/10 px-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  🏬
                </div>
                <h3 className="text-lg font-bold">No shops found</h3>
                <p className="mt-2 max-w-md text-sm text-gray-400">
                  Create your first vendor with{" "}
                  <span className="font-bold text-white">New Shop</span>.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filtered.map((s: any) => (
                  <div
                    key={s._id}
                    className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] shadow-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                  >
                    {s.logoUrl ? (
                      <img
                        src={s.logoUrl}
                        alt={s.name}
                        className="h-48 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-5xl">
                        🏪
                      </div>
                    )}

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gray-400">
                            {prettyKey(s.categoryKey)}{" "}
                            <span className="normal-case text-gray-500">
                              ({s.categoryKey})
                            </span>
                          </div>

                          <h3 className="mt-2 truncate text-xl font-bold text-white">
                            {s.name}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm text-gray-400">
                            {s.description || "No description provided"}
                          </p>

                          {s.location?.address && (
                            <p className="mt-3 text-xs text-gray-500">
                              📍 {s.location.address}
                            </p>
                          )}

                          <div className="mt-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                s.isOpen
                                  ? "border border-emerald-400/20 bg-emerald-500/15 text-emerald-300"
                                  : "border border-white/10 bg-white/5 text-gray-300"
                              }`}
                            >
                              {s.isOpen ? "OPEN" : "CLOSED"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                          href={`/shops/${s._id}/edit`}
                          className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => onDelete(s._id)}
                          className="rounded-2xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>

                        <Link
                          href={`/shops/${s._id}/menu`}
                          className="rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.01] hover:from-fuchsia-500 hover:to-indigo-500"
                        >
                          Menu
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 text-xs text-gray-500">
            If list is empty after switching tenant, click{" "}
            <span className="font-bold text-gray-300">Refresh</span>.
          </div>
        </div>
      </div>
    </Protected>
  );
}
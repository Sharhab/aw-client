"use client";

import { useEffect, useMemo, useState } from "react";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type Category = {
  _id: string;
  key: string;
  title: string;
  subtitle: string;
  icon: string;
  colors: string[];
  isActive: boolean;
};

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
      ? "border-rose-400/20 bg-rose-500/15 text-rose-300"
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

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [key, setKey] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [icon, setIcon] = useState("🍽️");
  const [colors, setColors] = useState("#111827,#334155");

  const counts = useMemo(() => {
    const active = items.filter((x) => x.isActive).length;
    const disabled = items.length - active;
    return {
      total: items.length,
      active,
      disabled,
    };
  }, [items]);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/categories");
      setItems(Array.isArray(res.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    await api.post("/admin/categories", {
      key,
      title,
      subtitle,
      icon,
      colors: colors
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setKey("");
    setTitle("");
    setSubtitle("");
    setIcon("🍽️");
    setColors("#111827,#334155");
    await load();
  };

  const toggle = async (c: Category) => {
    await api.patch(`/admin/categories/${c._id}`, { isActive: !c.isActive });
    await load();
  };

  const del = async (id: string) => {
    await api.delete(`/admin/categories/${id}`);
    await load();
  };

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_30%),linear-gradient(to_bottom_right,_#030712,_#0f172a,_#111827)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* HERO */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-transparent pointer-events-none" />

            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                  Auta Waziri Delivery
                </p>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Categories Management
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
                  Create, manage, enable, and remove marketplace categories for
                  your delivery platform.
                </p>
              </div>

              <div className="flex shrink-0">
                <button
                  onClick={load}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatChip label="Total Categories" value={counts.total} />
            <StatChip label="Active" value={counts.active} tone="success" />
            <StatChip label="Disabled" value={counts.disabled} tone="muted" />
          </div>

          {/* CREATE */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="border-b border-white/10 bg-white/5 px-5 py-4">
              <div className="font-extrabold text-white">Create Category</div>
              <div className="mt-1 text-xs text-gray-400">
                Use a unique <span className="font-bold text-gray-200">key</span>{" "}
                like restaurants, rider, boutique, or ice_cream.
              </div>
            </div>

            <div className="p-5">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                <input
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
                  placeholder="key e.g restaurants"
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                />
                <input
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
                  placeholder="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <input
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
                  placeholder="subtitle"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                />
                <input
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
                  placeholder="icon (emoji)"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                />
                <input
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 outline-none focus:border-fuchsia-400/40 focus:bg-white/15"
                  placeholder="colors #111827,#334155"
                  value={colors}
                  onChange={(e) => setColors(e.target.value)}
                />
              </div>

              <button
                onClick={create}
                className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-5 py-3 font-bold text-white shadow-lg shadow-fuchsia-950/40 transition hover:scale-[1.01] hover:from-fuchsia-500 hover:to-indigo-500"
              >
                Create Category <span aria-hidden>→</span>
              </button>
            </div>
          </div>

          {/* LIST */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 p-5">
              <div className="font-extrabold text-white">Categories List</div>
              <div className="text-xs text-gray-400">
                {loading ? "Loading..." : `${items.length} total`}
              </div>
            </div>

            {loading ? (
              <div className="grid gap-4 p-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="h-5 w-40 rounded bg-white/10" />
                    <div className="mt-3 h-4 w-full rounded bg-white/10" />
                    <div className="mt-2 h-4 w-1/2 rounded bg-white/10" />
                    <div className="mt-4 h-10 w-40 rounded bg-white/10" />
                  </div>
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  🧩
                </div>
                <h3 className="text-lg font-bold text-white">No categories yet</h3>
                <p className="mt-2 max-w-md text-sm text-gray-400">
                  Start by creating your first category for shops and menu
                  grouping.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 p-5 md:grid-cols-2">
                {items.map((c) => (
                  <div
                    key={c._id}
                    className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-2xl">{c.icon}</span>

                          <span className="text-lg font-extrabold text-white">
                            {c.title}
                          </span>

                          <span className="rounded-full border border-white/10 bg-white/10 px-2 py-1 text-xs font-bold text-gray-200">
                            {c.key}
                          </span>

                          {!c.isActive && (
                            <span className="rounded-full border border-rose-400/20 bg-rose-500/15 px-2 py-1 text-xs font-bold text-rose-300">
                              disabled
                            </span>
                          )}
                        </div>

                        <div className="mt-2 text-sm text-gray-400 break-words">
                          {c.subtitle || "No subtitle provided"}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">
                            colors:
                          </span>

                          {c.colors?.map((col) => (
                            <span
                              key={col}
                              className="rounded-full border border-white/10 bg-white/10 px-2 py-1 text-xs font-bold text-gray-200"
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        onClick={() => toggle(c)}
                        className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        {c.isActive ? "Disable" : "Enable"}
                      </button>

                      <button
                        onClick={() => del(c._id)}
                        className="rounded-2xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Protected>
  );
}
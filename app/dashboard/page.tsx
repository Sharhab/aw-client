"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type Stats = {
  categories: number;
  shops: number;
  menuItems: number;
  orders: number;
};

type Shop = {
  _id: string;
  name: string;
  description?: string;
  categoryKey?: string;
  isOpen?: boolean;
};

function StatCard({
  title,
  value,
  hint,
  href,
}: {
  title: string;
  value: string;
  hint: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
    >
      <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gray-400">
        {title}
      </div>

      <div className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        {value}
      </div>

      <div className="mt-2 text-sm font-medium text-gray-400">{hint}</div>

      <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">
        <span className="group-hover:underline">Open</span>
        <span aria-hidden>→</span>
      </div>
    </Link>
  );
}

function DashboardCard({
  title,
  value,
  hint,
  href,
  buttonText,
  loading,
}: {
  title: string;
  value: string;
  hint: string;
  href: string;
  buttonText: string;
  loading: boolean;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
      <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gray-400">
        {title}
      </div>

      {loading ? (
        <div className="mt-3 h-10 w-16 animate-pulse rounded-xl bg-white/10" />
      ) : (
        <div className="mt-3 text-3xl font-extrabold tracking-tight text-white">
          {value}
        </div>
      )}

      <div className="mt-2 text-sm font-medium text-gray-400">{hint}</div>

      <div className="mt-5">
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:from-fuchsia-500 hover:to-indigo-500"
        >
          {buttonText} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [shopsLoading, setShopsLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const tenantId =
    typeof window !== "undefined" ? localStorage.getItem("tenantId") : null;

  async function loadDashboard() {
    try {
      setErr(null);
      setLoading(true);

      const res = await api.get("/admin/stats");
      setStats(res.data);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to load dashboard stats");
      setStats(null);
    } finally {
      setLoading(false);
    }
  }

  async function loadShops() {
    try {
      setShopsLoading(true);
      const res = await api.get("/admin/shops");
      setShops(Array.isArray(res.data) ? res.data : []);
    } catch {
      setShops([]);
    } finally {
      setShopsLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
    loadShops();
  }, []);

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_30%),linear-gradient(to_bottom_right,_#030712,_#0f172a,_#111827)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* HERO */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-transparent pointer-events-none" />

            <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                  Auta Waziri Delivery
                </p>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Dashboard Overview
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
                  Manage categories, shops, menu items, and customer orders from
                  one premium control center.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:w-auto lg:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">
                    {loading ? "…" : String(stats?.categories ?? 0)}
                  </div>
                  <div className="text-xs text-gray-400">Categories</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">
                    {loading ? "…" : String(stats?.shops ?? 0)}
                  </div>
                  <div className="text-xs text-gray-400">Shops</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">
                    {loading ? "…" : String(stats?.menuItems ?? 0)}
                  </div>
                  <div className="text-xs text-gray-400">Menu Items</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">
                    {loading ? "…" : String(stats?.orders ?? 0)}
                  </div>
                  <div className="text-xs text-gray-400">Orders</div>
                </div>
              </div>
            </div>
          </div>

          {!tenantId && (
            <div className="mt-6 rounded-3xl border border-yellow-400/20 bg-yellow-500/10 px-5 py-4 text-yellow-100 backdrop-blur-xl">
              <div className="font-extrabold">No tenant selected</div>
              <div className="mt-1 text-sm text-yellow-100/80">
                Choose a tenant from the top bar (super admin) or log in as a
                tenant admin.
              </div>
            </div>
          )}

          {err && (
            <div className="mt-6 rounded-3xl border border-red-400/20 bg-red-500/10 px-5 py-4 text-red-100 backdrop-blur-xl">
              <div className="font-extrabold">Something went wrong</div>
              <div className="mt-1 text-sm text-red-100/80">{err}</div>
            </div>
          )}

          {/* MAIN STATS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <DashboardCard
              title="Categories"
              value={String(stats?.categories ?? 0)}
              hint="Restaurant, Ice cream, Rider…"
              href="/categories"
              buttonText="Manage"
              loading={loading}
            />

            <DashboardCard
              title="Shops"
              value={String(stats?.shops ?? 0)}
              hint="Create vendors inside categories."
              href="/shops"
              buttonText="Manage"
              loading={loading}
            />

            <DashboardCard
              title="Menu Items"
              value={String(stats?.menuItems ?? 0)}
              hint="Foods, ice cream, fees…"
              href="/shops"
              buttonText="Open Shops"
              loading={loading}
            />

            <DashboardCard
              title="Orders"
              value={String(stats?.orders ?? 0)}
              hint="Track status and dispatch riders."
              href="/orders"
              buttonText="Open"
              loading={loading}
            />

            <DashboardCard
              title="Physical Fleet"
              value="GPS Tracking"
              hint="Monitor motorcycles and GPS devices."
              href="/fleet"
              buttonText="Manage Fleet"
              loading={false}
            />
          </div>

          {/* QUICK ACTIONS */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Quick Actions</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Jump directly into the most common admin tasks.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard
                title="Quick"
                value="Create Category"
                hint="Add Restaurant / Ice Cream / Rider"
                href="/categories"
              />
              <StatCard
                title="Quick"
                value="Create Shop"
                hint="Add a vendor into a category"
                href="/shops"
              />
              <StatCard
                title="Quick"
                value="Manage Orders"
                hint="Track and update customer orders"
                href="/orders"
              />
            </div>
          </div>

          {/* QUICK MENU ACCESS */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Quick Menu Access</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Open any shop menu directly from the dashboard.
                </p>
              </div>
            </div>

            {shopsLoading ? (
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="h-4 w-24 rounded bg-white/10" />
                    <div className="mt-3 h-6 w-2/3 rounded bg-white/10" />
                    <div className="mt-3 h-4 w-full rounded bg-white/10" />
                    <div className="mt-5 h-10 w-32 rounded-2xl bg-white/10" />
                  </div>
                ))}
              </div>
            ) : shops.length === 0 ? (
              <div className="mt-5 rounded-3xl border border-dashed border-white/10 bg-black/10 px-6 py-10 text-center">
                <div className="text-lg font-bold text-white">No shops found</div>
                <div className="mt-2 text-sm text-gray-400">
                  Create a shop first before opening its menu directly.
                </div>

                <Link
                  href="/shops"
                  className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:from-fuchsia-500 hover:to-indigo-500"
                >
                  Go to Shops <span aria-hidden>→</span>
                </Link>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {shops.map((shop) => (
                  <div
                    key={shop._id}
                    className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                  >
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gray-400">
                      {shop.categoryKey || "shop"}
                    </div>

                    <div className="mt-2 text-xl font-bold text-white">
                      {shop.name}
                    </div>

                    <div className="mt-2 line-clamp-2 text-sm text-gray-400">
                      {shop.description || "No description provided"}
                    </div>

                    <div className="mt-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          shop.isOpen
                            ? "border border-emerald-400/20 bg-emerald-500/15 text-emerald-300"
                            : "border border-white/10 bg-white/5 text-gray-300"
                        }`}
                      >
                        {shop.isOpen ? "OPEN" : "CLOSED"}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={`/shops/${shop._id}/menu`}
                        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:from-fuchsia-500 hover:to-indigo-500"
                      >
                        Open Menu <span aria-hidden>→</span>
                      </Link>

                      <Link
                        href={`/shops/${shop._id}/edit`}
                        className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        Edit Shop
                      </Link>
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
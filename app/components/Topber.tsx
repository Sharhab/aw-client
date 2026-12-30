"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { logout } from "../lib/auth";
import api from "../lib/api";

type Tenant = { _id: string; name: string; slug: string };

export default function Topbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [hydrated, setHydrated] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [tenantId, setTenantId] = useState<string>("");

  const hasValidTenant = (tid: string | null | undefined) => {
    if (!tid) return false;
    const v = String(tid).trim();
    if (!v) return false;
    if (v === "null" || v === "undefined") return false;
    return true;
  };

  // client-only hydrate
  useEffect(() => {
    const r = localStorage.getItem("role");
    const tid = localStorage.getItem("tenantId") || "";
    setRole(r);
    setTenantId(tid);
    setHydrated(true);
  }, []);

  // keep state synced if localStorage changes (very common when switching tenant)
  useEffect(() => {
    if (!hydrated) return;
    const sync = () => setTenantId(localStorage.getItem("tenantId") || "");
    window.addEventListener("focus", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("focus", sync);
      window.removeEventListener("storage", sync);
    };
  }, [hydrated]);

  // load tenants list
  useEffect(() => {
    const loadTenants = async () => {
      if (role !== "super_admin") return;
      try {
        const res = await api.get("/admin/tenants");
        setTenants(Array.isArray(res.data) ? res.data : []);
      } catch {
        setTenants([]);
      }
    };
    loadTenants();
  }, [role]);

  // ✅ IMPORTANT: dashboard is allowed without tenant
  const tenantRequiredPage = useMemo(() => {
  return (
    pathname.startsWith("/categories") ||
    pathname.startsWith("/shops") ||
    pathname.startsWith("/orders") ||
    pathname.startsWith("/menu") ||
    pathname.startsWith("/rider-bikes") ||
    pathname.startsWith("/fleet")
  );
}, [pathname]);

  const allowWithoutTenant = useMemo(() => {
    return pathname === "/tenants" || pathname === "/login" || pathname === "/register";
  }, [pathname]);

  // redirect only on tenant-required pages
  useEffect(() => {
    if (!hydrated) return;
    if (role !== "super_admin") return;
    if (allowWithoutTenant) return;

    const tid = localStorage.getItem("tenantId") || tenantId;
    const ok = hasValidTenant(tid);

    if (!ok && tenantRequiredPage) {
      router.replace("/tenants");
    }
  }, [hydrated, role, tenantId, tenantRequiredPage, allowWithoutTenant, router]);

  const onSwitchTenant = (tid: string) => {
    if (!hasValidTenant(tid)) {
      localStorage.removeItem("tenantId");
      setTenantId("");
      router.replace("/tenants");
      return;
    }

    localStorage.setItem("tenantId", tid);
    setTenantId(tid);

    // go dashboard after selecting tenant
    router.replace("/dashboard");
  };

  const activeClass = (active: boolean) =>
    `rounded-2xl px-3 py-2 transition ${
      active
        ? "bg-black text-white"
        : "border border-gray-200 bg-white text-gray-900 hover:bg-gray-100"
    }`;

  return (
    <div className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center font-extrabold text-sm shadow-sm">
            AW
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold text-gray-900">AW Admin</div>
            <div className="text-xs font-semibold text-gray-600">
              {role === "super_admin" ? "Super Admin" : role ? role.replace("_", " ") : "—"}
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="flex flex-wrap items-center justify-end gap-2 text-sm font-extrabold">
          <Link href="/dashboard" className={activeClass(pathname === "/dashboard")}>
            Dashboard
          </Link>

          <Link href="/categories" className={activeClass(pathname.startsWith("/categories"))}>
            Categories
          </Link>

          <Link href="/shops" className={activeClass(pathname.startsWith("/shops"))}>
            Shops
          </Link>
             <Link href="/rider-bikes" className={activeClass(pathname.startsWith("/rider-bikes"))}>Rider Bikes</Link>
          <Link href="/fleet" className={activeClass(pathname.startsWith("/fleet"))}>Fleet</Link>
          {role === "super_admin" && (
            <Link href="/tenants" className={activeClass(pathname.startsWith("/tenants"))}>
              Tenants
            </Link>
          )}

          {role === "super_admin" && (
            <select
              className="rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black focus:border-black"
              value={tenantId}
              onChange={(e) => onSwitchTenant(e.target.value)}
              title="Switch tenant"
            >
              <option value="">Select tenant…</option>
              {tenants.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name} ({t.slug})
                </option>
              ))}
            </select>
          )}

          <button
            className="rounded-2xl bg-black text-white px-4 py-2 text-sm font-extrabold hover:opacity-90"
            onClick={() => {
              logout();
              localStorage.removeItem("role");
              localStorage.removeItem("tenantId");
              router.replace("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* helper bar: only show outside /tenants */}
      {hydrated &&
        role === "super_admin" &&
        !hasValidTenant(tenantId) &&
        pathname !== "/tenants" && (
          <div className="border-t bg-yellow-50">
            <div className="max-w-5xl mx-auto px-4 py-2 text-xs font-semibold text-yellow-900">
              No tenant selected — you can view Dashboard, but select a tenant to manage Shops/Categories/Menu/Orders.
            </div>
          </div>
        )}
    </div>
  );
}
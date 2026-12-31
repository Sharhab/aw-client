"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type Tenant = {
  _id: string;
  name: string;
  slug: string;
  serviceState?: string;
  createdAt: string;
};

const NIGERIAN_SERVICE_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa",
  "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo",
  "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
  "Sokoto", "Taraba", "Yobe", "Zamfara", "Federal Capital Territory",
] as const;

export default function TenantsPage() {
  const router = useRouter();

  const [items, setItems] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [tenantName, setTenantName] = useState("");
  const [serviceState, setServiceState] = useState("Kaduna");
  const [slug, setSlug] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

  const currentTenantId =
    typeof window !== "undefined" ? localStorage.getItem("tenantId") : null;

  const hasTenant = useMemo(() => {
    const v = String(currentTenantId || "").trim();
    return !!v && v !== "null" && v !== "undefined";
  }, [currentTenantId]);

  const load = async () => {
    setLoading(true);
    setErr(null);
    try {
      const res = await api.get("/admin/tenants");
      setItems(res.data);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to load tenants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    setErr(null);
    try {
      const res = await api.post("/admin/tenants", {
        tenantName,
        serviceState,
        slug,
        adminName,
        adminEmail,
        adminPassword,
      });

      // ✅ auto-switch to newly created tenant
      localStorage.setItem("tenantId", res.data.tenant._id);

      // reload list
      await load();

      // reset form
      setTenantName("");
      setServiceState("Kaduna");
      setSlug("");
      setAdminName("");
      setAdminEmail("");
      setAdminPassword("");

      // ✅ go dashboard (so Topbar will not force redirect back)
      router.replace("/dashboard");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Create failed");
    }
  };

  const del = async (id: string) => {
    if (!confirm("Delete tenant? This may delete its users too.")) return;
    setErr(null);
    try {
      await api.delete(`/admin/tenants/${id}`);
      await load();
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Delete failed");
    }
  };

  const switchTenant = (id: string) => {
    localStorage.setItem("tenantId", id);
    // ✅ no hard reload — go to dashboard so tenant-scoped pages work
    router.replace("/dashboard");
  };

  if (role !== "super_admin") {
    return (
      <Protected>
        <Topbar />
        <div className="min-h-[calc(100vh-64px)] bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 py-6">
            <div className="rounded-3xl bg-white shadow-sm ring-1 ring-gray-200 p-6">
              <div className="font-extrabold text-xl text-gray-900">Access denied</div>
              <div className="text-gray-700 mt-2 font-semibold">
                Only super_admin can manage tenants.
              </div>
            </div>
          </div>
        </div>
      </Protected>
    );
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                Tenants
              </h1>
              <p className="mt-1 text-base font-semibold text-gray-700">
                Create companies + auto-create tenant admin users.
              </p>
            </div>

            <button
              disabled={!hasTenant}
              onClick={() => router.replace("/dashboard")}
              className="rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-extrabold text-gray-900 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              title={!hasTenant ? "Select a tenant first" : "Back to dashboard"}
            >
              Back to Dashboard
            </button>
          </div>

          {/* Error */}
          {err && (
            <div className="mt-5 rounded-3xl bg-red-50 border border-red-200 px-5 py-4 text-red-800">
              <div className="font-extrabold">Something went wrong</div>
              <div className="mt-1 text-sm font-semibold">{err}</div>
            </div>
          )}

          {/* Create form */}
          <div className="mt-6 rounded-3xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
            <div className="px-5 py-4 border-b bg-gray-50">
              <div className="font-extrabold text-gray-900">Create Tenant</div>
              <div className="text-xs font-semibold text-gray-700 mt-1">
                Creates a tenant + a tenant admin user.
              </div>
            </div>

            <div className="p-5 grid md:grid-cols-2 gap-3">
              <input
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Tenant name (Auta Waziri Delivery)"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
              />
              <select
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black focus:border-black"
                value={serviceState}
                onChange={(e) => setServiceState(e.target.value)}
              >
                {NIGERIAN_SERVICE_STATES.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              <input
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Slug (auta-waziri)"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
              <input
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Admin name"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
              />
              <input
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Admin email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
              />
              <input
                className="border border-gray-300 rounded-2xl px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                placeholder="Admin password (min 6)"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                type="password"
              />
              <button
                onClick={create}
                className="rounded-2xl bg-black text-white font-extrabold px-4 py-3 hover:opacity-90"
              >
                Create
              </button>
            </div>
          </div>

          {/* List */}
          <div className="mt-6 rounded-3xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
            <div className="p-5 border-b bg-gray-50 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-gray-900">All Tenants</div>
                <div className="text-xs font-semibold text-gray-700 mt-1">
                  Select a tenant to work on dashboard, shops, categories, menu and orders.
                </div>
              </div>

              <button
                onClick={load}
                className="rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-extrabold text-gray-900 hover:bg-gray-100"
              >
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="p-6 text-gray-700 font-semibold">Loading...</div>
            ) : (
              <div className="divide-y">
                {items.map((t) => {
                  const selected = currentTenantId === t._id;
                  return (
                    <div
                      key={t._id}
                      className="p-5 flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="font-extrabold text-gray-900">{t.name}</div>
                          {selected && (
                            <span className="text-xs font-extrabold px-2 py-1 rounded-full bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200">
                              SELECTED
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-gray-700 mt-1">
                          slug: <span className="font-extrabold">{t.slug}</span> · state: <span className="font-extrabold">{t.serviceState || "Kaduna"}</span>
                        </div>
                        <div className="text-xs font-semibold text-gray-600 mt-1">
                          id: {t._id}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          className="rounded-2xl bg-black text-white px-4 py-2 text-sm font-extrabold hover:opacity-90"
                          onClick={() => switchTenant(t._id)}
                        >
                          Switch
                        </button>

                        <button
                          className="rounded-2xl bg-red-600 text-white px-4 py-2 text-sm font-extrabold hover:opacity-90"
                          onClick={() => del(t._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}

                {items.length === 0 && (
                  <div className="p-6 text-gray-700 font-semibold">No tenants yet.</div>
                )}
              </div>
            )}
          </div>

          {/* Helper */}
          <div className="mt-5 text-xs font-semibold text-gray-700">
            If you keep returning to this page, it means <span className="font-extrabold">tenantId</span> is missing or invalid in localStorage.
            Click <span className="font-extrabold">Switch</span> to select a tenant.
          </div>
        </div>
      </div>
    </Protected>
  );
}
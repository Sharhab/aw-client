"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export default function RegisterTenantAdminPage() {
  const router = useRouter();

  const [tenantName, setTenantName] = useState("");
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const autoSlug = (v: string) =>
    v
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const submit = async () => {
    try {
      setLoading(true);
      setErr(null);

      const body = {
        tenantName: tenantName.trim(),
        slug: (slug || autoSlug(tenantName)).trim(),
        name: name.trim(),
        email: email.trim(),
        password,
      };

      const res = await api.post("/auth/register-tenant", body);

      // ✅ store auth
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      // ✅ tenant admin always has tenantId
      if (res.data.tenantId) {
        localStorage.setItem("tenantId", res.data.tenantId);
      } else {
        localStorage.removeItem("tenantId");
      }

      router.replace("/dashboard");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const isValid =
    tenantName.trim().length >= 2 &&
    (slug.trim().length >= 2 || autoSlug(tenantName).length >= 2) &&
    name.trim().length >= 2 &&
    email.trim().includes("@") &&
    password.length >= 6;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow p-6">
        <h1 className="text-2xl font-extrabold">Create Tenant Admin</h1>
        <p className="mt-1 text-sm text-gray-600">
          Create a new tenant (company) + first admin account.
        </p>

        {err && (
          <div className="mt-4 text-sm text-red-600 font-semibold">{err}</div>
        )}

        <div className="mt-5 grid gap-4">
          <div>
            <label className="block text-sm font-bold">Tenant Name</label>
            <input
              className="mt-2 w-full rounded-xl border px-3 py-3"
              value={tenantName}
              onChange={(e) => {
                setTenantName(e.target.value);
                if (!slug) setSlug(autoSlug(e.target.value));
              }}
              placeholder="Auta Waziri Delivery Place"
            />
          </div>

          <div>
            <label className="block text-sm font-bold">Tenant Slug</label>
            <input
              className="mt-2 w-full rounded-xl border px-3 py-3"
              value={slug}
              onChange={(e) => setSlug(autoSlug(e.target.value))}
              placeholder="auta-waziri"
            />
            <div className="mt-1 text-xs text-gray-500">
              Used in URLs / internal keys. Letters & numbers only.
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold">Admin Name</label>
              <input
                className="mt-2 w-full rounded-xl border px-3 py-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Owner / Admin"
              />
            </div>

            <div>
              <label className="block text-sm font-bold">Admin Email</label>
              <input
                className="mt-2 w-full rounded-xl border px-3 py-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold">Password</label>
            <input
              className="mt-2 w-full rounded-xl border px-3 py-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              type="password"
            />
          </div>

          <button
            onClick={submit}
            disabled={loading || !isValid}
            className="mt-2 w-full rounded-xl bg-black text-white font-extrabold py-3 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Tenant & Admin"}
          </button>

          <div className="text-sm text-gray-600 text-center">
            Already have an admin?{" "}
            <a className="font-bold underline" href="/login">
              Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
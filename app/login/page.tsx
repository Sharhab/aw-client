"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      console.log("🔵 LOGIN CLICKED");
      console.log("🔵 EMAIL:", email);
      console.log("🔵 PASSWORD LENGTH:", password.length);

      setLoading(true);
      setErr(null);

      console.log("🔵 API BASE URL:", process.env.NEXT_PUBLIC_API_URL);
      console.log("🔵 Sending POST /auth/login...");

      const res = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      console.log("🟢 FULL AXIOS RESPONSE:", res);
      console.log("🟢 RESPONSE DATA:", res.data);

      const { token, tenantId, user } = res.data || {};

      console.log("🟢 TOKEN EXISTS:", !!token);
      console.log("🟢 TENANT:", tenantId);
      console.log("🟢 USER:", user);

      if (!token || !user?.role) {
        throw new Error("Login response missing token or user role");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);

      if (tenantId && tenantId !== "null" && tenantId !== "undefined") {
        localStorage.setItem("tenantId", tenantId);
      } else {
        localStorage.removeItem("tenantId");
      }

      console.log("🟢 STORAGE TOKEN:", localStorage.getItem("token"));
      console.log("🟢 STORAGE ROLE:", localStorage.getItem("role"));
      console.log("🟢 STORAGE TENANT:", localStorage.getItem("tenantId"));

      if (user.role === "super_admin") {
        console.log("➡️ Redirecting to /tenants");
        router.replace("/tenants");
      } else {
        console.log("➡️ Redirecting to /dashboard");
        router.replace("/dashboard");
      }
    } catch (e: any) {
      console.log("🔴 LOGIN ERROR FULL:", e);
      console.log("🔴 ERROR RESPONSE:", e?.response);
      console.log("🔴 ERROR RESPONSE DATA:", e?.response?.data);
      console.log("🔴 ERROR STATUS:", e?.response?.status);

      const msg =
        e?.response?.data?.message ||
        e?.response?.data?.path ||
        e?.message ||
        "Login failed";

      console.log("🔴 FINAL ERROR MESSAGE:", msg);
      setErr(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white shadow p-6">
        <h1 className="text-2xl font-extrabold">Admin Login</h1>
        <p className="mt-1 text-sm text-gray-600">Auta Waziri Delivery Place</p>

        {err && <div className="mt-4 text-sm text-red-600 font-semibold">{err}</div>}

        <label className="block mt-5 text-sm font-bold">Email</label>
        <input
          className="mt-2 w-full rounded-xl border px-3 py-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@email.com"
        />

        <label className="block mt-4 text-sm font-bold">Password</label>
        <input
          className="mt-2 w-full rounded-xl border px-3 py-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          type="password"
        />

        <button
          onClick={login}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-black text-white font-extrabold py-3 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <div className="mt-4 text-sm text-gray-600 text-center">
          New company?{" "}
          <a className="font-bold underline" href="/register">
            Create tenant admin
          </a>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Protected from "../../../components/Protecteed";
import Topbar from "../../../components/Topber";
import api from "../../../lib/api";

export default function EditShopPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [categoryKey, setCategoryKey] = useState("restaurant");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await api.get(`/admin/shops/${id}`);
        if (!mounted) return;
        const s = res.data;
        setCategoryKey(s.categoryKey);
        setName(s.name);
        setDescription(s.description || "");
        setIsOpen(!!s.isOpen);
      } catch (e: any) {
        alert(e?.response?.data?.message || "Failed to load shop");
        router.push("/shops");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id, router]);

  async function save() {
    if (!name.trim()) return alert("Name is required");

    try {
      setSaving(true);
      await api.put(`/admin/shops/${id}`, { categoryKey, name, description, isOpen });
      router.push("/shops");
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Protected>
      <Topbar />
      <div className="max-w-3xl mx-auto p-4">
        <h1 className="text-2xl font-extrabold">Edit Shop</h1>

        {loading ? (
          <div className="mt-6 rounded-2xl bg-white shadow p-6 font-bold">Loading…</div>
        ) : (
          <div className="mt-6 rounded-2xl bg-white shadow p-5">
            <div className="text-sm font-extrabold text-gray-500">Category</div>
            <select
              value={categoryKey}
              onChange={(e) => setCategoryKey(e.target.value)}
              className="mt-2 w-full rounded-xl border px-3 py-2"
            >
              <option value="restaurant">Restaurant</option>
              <option value="ice_cream">Ice Cream</option>
              <option value="rider">Rider</option>
            </select>

            <div className="mt-4 text-sm font-extrabold text-gray-500">Name</div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border px-3 py-2"
            />

            <div className="mt-4 text-sm font-extrabold text-gray-500">Description</div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2 w-full rounded-xl border px-3 py-2 min-h-[90px]"
            />

            <div className="mt-4 flex items-center gap-3">
              <input
                id="isOpen"
                type="checkbox"
                checked={isOpen}
                onChange={(e) => setIsOpen(e.target.checked)}
              />
              <label htmlFor="isOpen" className="font-extrabold">
                Shop is open
              </label>
            </div>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => router.push("/shops")}
                className="rounded-xl border px-4 py-2 font-extrabold hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                disabled={saving}
                onClick={save}
                className="rounded-xl bg-black text-white px-4 py-2 font-extrabold hover:opacity-90 disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </div>
        )}
      </div>
    </Protected>
  );
}
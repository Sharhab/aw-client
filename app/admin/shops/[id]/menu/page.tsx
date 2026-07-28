"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Protected from "../../../../components/Protecteed";
import Topbar from "../../../../components/Topber";
import api from "../../../../lib/api";

type MenuItem = {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
};

export default function ShopMenuPage() {
  const params = useParams<{ id: string }>();
  const shopId = params.id;

  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string>("");
  const [imageUrl, setImageUrl] = useState("");

  async function load() {
    try {
      setLoading(true);
      const res = await api.get(`/admin/menu/${shopId}`);
      setItems(res.data || []);
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to load menu");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (shopId) load();
  }, [shopId]);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/upload/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setImageUrl(res.data.url || res.data.path || "");
    } catch (e: any) {
      alert(e?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function createItem() {
    if (!name.trim()) return alert("Name required");
    if (!price || Number(price) < 0) return alert("Invalid price");

    try {
      setSubmitting(true);

      await api.post(`/admin/menu/${shopId}`, {
        name,
        description,
        price: Number(price),
        imageUrl,
      });

      setName("");
      setDescription("");
      setPrice("");
      setImageUrl("");

      load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Create failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleAvailability(item: MenuItem) {
    try {
      await api.put(`/admin/menu/item/${item._id}`, {
        isAvailable: !item.isAvailable,
      });
      load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Update failed");
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete item?")) return;

    try {
      await api.delete(`/admin/menu/item/${id}`);
      load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Delete failed");
    }
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_30%),linear-gradient(to_bottom_right,_#030712,_#0f172a,_#111827)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* TOP HERO */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-transparent pointer-events-none" />

            <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                  Auta Waziri Delivery
                </p>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Shop Menu Management
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
                  Add beautiful menu items, upload food images, control item
                  availability, and manage your shop menu in one place.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:w-auto">
                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">{items.length}</div>
                  <div className="text-xs text-gray-400">Total Items</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
                  <div className="text-xl font-bold">
                    {items.filter((i) => i.isAvailable).length}
                  </div>
                  <div className="text-xs text-gray-400">Visible</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[420px_1fr]">
            {/* FORM PANEL */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-5">
                <h2 className="text-xl font-bold">Add New Item</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Fill the form below to create a new menu item.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Item Name
                  </label>
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-fuchsia-400/40 focus:bg-white/15"
                    placeholder="e.g. Chicken Suya Rice"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-fuchsia-400/40 focus:bg-white/15"
                    placeholder="Describe the item briefly..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Price (₦)
                  </label>
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-fuchsia-400/40 focus:bg-white/15"
                    placeholder="e.g. 2500"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Upload Image
                  </label>

                  <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-4 transition hover:bg-white/10">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="block w-full cursor-pointer text-sm text-gray-300 file:mr-4 file:rounded-xl file:border-0 file:bg-white file:px-4 file:py-2 file:font-semibold file:text-gray-900 hover:file:bg-gray-200"
                    />

                    {uploading && (
                      <p className="mt-3 text-sm text-amber-300 animate-pulse">
                        Uploading image...
                      </p>
                    )}

                    {imageUrl && (
                      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-3">
                        <p className="mb-3 text-xs uppercase tracking-wide text-gray-400">
                          Preview
                        </p>
                        <img
                          src={imageUrl}
                          alt="Preview"
                          className="h-36 w-full rounded-2xl object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={createItem}
                  disabled={submitting}
                  className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-4 py-3 font-semibold text-white shadow-lg shadow-fuchsia-950/40 transition hover:scale-[1.01] hover:from-fuchsia-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Adding Item..." : "Add Menu Item"}
                </button>
              </div>
            </div>

            {/* LIST PANEL */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold">Existing Menu Items</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Manage visibility and remove items when needed.
                  </p>
                </div>
              </div>

              {loading ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="h-40 rounded-2xl bg-white/10" />
                      <div className="mt-4 h-4 w-2/3 rounded bg-white/10" />
                      <div className="mt-2 h-3 w-full rounded bg-white/10" />
                      <div className="mt-2 h-3 w-1/2 rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              ) : items.length === 0 ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-black/10 px-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    🍽️
                  </div>
                  <h3 className="text-lg font-bold">No menu items yet</h3>
                  <p className="mt-2 max-w-md text-sm text-gray-400">
                    Start by adding your first food or drink item from the form
                    on the left.
                  </p>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] shadow-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                    >
                      <div className="relative">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-48 w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-5xl">
                            🍔
                          </div>
                        )}

                        <div className="absolute left-3 top-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              item.isAvailable
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/20"
                                : "bg-rose-500/20 text-rose-300 border border-rose-400/20"
                            }`}
                          >
                            {item.isAvailable ? "Available" : "Hidden"}
                          </span>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {item.name}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-sm text-gray-400">
                              {item.description || "No description provided"}
                            </p>
                          </div>

                          <div className="shrink-0 rounded-2xl bg-emerald-500/10 px-3 py-2 text-sm font-bold text-emerald-300">
                            ₦{item.price.toLocaleString()}
                          </div>
                        </div>

                        <div className="mt-5 flex gap-3">
                          <button
                            onClick={() => toggleAvailability(item)}
                            className="flex-1 rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                          >
                            {item.isAvailable ? "Hide Item" : "Show Item"}
                          </button>

                          <button
                            onClick={() => deleteItem(item._id)}
                            className="rounded-2xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Protected>
  );
}

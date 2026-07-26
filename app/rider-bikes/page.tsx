"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type RiderBike = {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  baseFare: number;
  pricePerKm: number;
  isActive: boolean;
};

export default function RiderBikesPage() {
  const [items, setItems] = useState<RiderBike[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [baseFare, setBaseFare] = useState("500");
  const [pricePerKm, setPricePerKm] = useState("150");
  const [imageUrl, setImageUrl] = useState("");

  async function load() {
    try {
      setLoading(true);
      const res = await api.get("/admin/rider-bikes");
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to load rider bikes");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = 8 * 1024 * 1024;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      e.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      alert("Image too large. Please choose an image below 8MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/upload/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setImageUrl(res.data.url);
    } catch (e: any) {
      alert(e?.response?.data?.message || "Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function createBike() {
    if (!name.trim()) return alert("Bike name is required");
    if (Number(baseFare) < 0) return alert("Base fare must be valid");
    if (Number(pricePerKm) < 0) return alert("Price per km must be valid");

    try {
      setSaving(true);

      await api.post("/admin/rider-bikes", {
        name: name.trim(),
        description: description.trim(),
        imageUrl,
        baseFare: Number(baseFare),
        pricePerKm: Number(pricePerKm),
      });

      setName("");
      setDescription("");
      setBaseFare("500");
      setPricePerKm("150");
      setImageUrl("");

      await load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to create bike");
    } finally {
      setSaving(false);
    }
  }

  async function toggleBike(item: RiderBike) {
    try {
      await api.put(`/admin/rider-bikes/${item._id}`, {
        isActive: !item.isActive,
      });
      await load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to update bike");
    }
  }

  async function deleteBike(id: string) {
    if (!confirm("Delete this bike option?")) return;

    try {
      await api.delete(`/admin/rider-bikes/${id}`);
      await load();
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to delete bike");
    }
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-black px-6 py-7 text-white">
              <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black">
                Rider Setup
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight">
                Rider Bikes
              </h1>

              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/75">
                Create bike options customers can choose when requesting a rider.
                Each bike has its own base fare and per-kilometer price.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.25fr]">
            {/* FORM */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-950">
                    Add Bike Option
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    Add a dispatch bike, motorbike, van, or any delivery option.
                  </p>
                </div>

                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-2xl text-white shadow-sm">
                  🛵
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="text-sm font-black text-slate-800">
                    Bike Name
                  </label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-slate-950 focus:ring-4 focus:ring-slate-100"
                    placeholder="e.g. Dispatch Bike"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-black text-slate-800">
                    Description
                  </label>
                  <textarea
                    className="mt-2 min-h-[105px] w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-slate-950 focus:ring-4 focus:ring-slate-100"
                    placeholder="Fast city delivery for small packages..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-black text-slate-800">
                      Base Fare
                    </label>
                    <div className="relative mt-2">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-500">
                        ₦
                      </span>
                      <input
                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-9 pr-4 font-semibold text-slate-900 outline-none transition focus:border-slate-950 focus:ring-4 focus:ring-slate-100"
                        placeholder="500"
                        type="number"
                        value={baseFare}
                        onChange={(e) => setBaseFare(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-black text-slate-800">
                      Price Per KM
                    </label>
                    <div className="relative mt-2">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-500">
                        ₦
                      </span>
                      <input
                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-9 pr-4 font-semibold text-slate-900 outline-none transition focus:border-slate-950 focus:ring-4 focus:ring-slate-100"
                        placeholder="150"
                        type="number"
                        value={pricePerKm}
                        onChange={(e) => setPricePerKm(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* IMAGE UPLOAD */}
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4">
                  <label className="block text-sm font-black text-slate-800">
                    Bike Image
                  </label>

                  <p className="mt-1 text-xs font-bold text-slate-500">
                    Upload JPG, PNG or WEBP. Max size: 8MB.
                  </p>

                  <input
                    className="mt-3 block w-full text-sm font-bold text-slate-700 file:mr-4 file:rounded-2xl file:border-0 file:bg-slate-950 file:px-4 file:py-2.5 file:text-sm file:font-black file:text-white hover:file:opacity-90 disabled:opacity-60"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />

                  {uploading && (
                    <div className="mt-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-600">
                      Uploading image...
                    </div>
                  )}

                  {imageUrl && (
                    <div className="mt-4 flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-3">
                      <img
                        src={imageUrl}
                        alt="Bike preview"
                        className="h-24 w-24 rounded-2xl border object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-black text-slate-950">
                          Image uploaded
                        </div>

                        <div className="mt-1 break-all text-xs font-semibold text-slate-500">
                          {imageUrl}
                        </div>

                        <button
                          type="button"
                          onClick={() => setImageUrl("")}
                          className="mt-3 rounded-2xl bg-red-50 px-3 py-2 text-xs font-black text-red-700 transition hover:bg-red-100"
                        >
                          Remove image
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={createBike}
                  disabled={saving || uploading}
                  className="w-full rounded-2xl bg-slate-950 py-3.5 font-black text-white shadow-sm transition hover:opacity-90 disabled:opacity-50"
                >
                  {saving ? "Adding Bike..." : "Add Bike"}
                </button>
              </div>
            </div>

            {/* LIST */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-950">
                    Bike Options
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    These are shown to customers after tapping Rider.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-black text-slate-800">
                  {loading ? "..." : `${items.length} bikes`}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {loading ? (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                    <div className="text-lg font-black text-slate-800">
                      Loading...
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                      Fetching rider bike options.
                    </p>
                  </div>
                ) : items.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                    <div className="text-5xl">🛵</div>
                    <div className="mt-3 text-xl font-black text-slate-950">
                      No rider bikes yet
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                      Add your first bike option from the form.
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item._id}
                      className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-sm transition hover:shadow-md"
                    >
                      <div className="flex gap-4 p-4">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-24 w-24 shrink-0 rounded-3xl border object-cover"
                          />
                        ) : (
                          <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-slate-100 text-4xl">
                            🛵
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-black text-slate-950">
                              {item.name}
                            </h3>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-black ${
                                item.isActive
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {item.isActive ? "ACTIVE" : "HIDDEN"}
                            </span>
                          </div>

                          <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">
                            {item.description || "No description added."}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-2xl bg-slate-950 px-3 py-2 text-xs font-black text-white">
                              Base ₦{Number(item.baseFare).toLocaleString()}
                            </span>

                            <span className="rounded-2xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-800">
                              ₦{Number(item.pricePerKm).toLocaleString()}/km
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              onClick={() => toggleBike(item)}
                              className={`rounded-2xl px-4 py-2 text-sm font-black transition ${
                                item.isActive
                                  ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                                  : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                              }`}
                            >
                              {item.isActive ? "Hide" : "Show"}
                            </button>

                            <button
                              onClick={() => deleteBike(item._id)}
                              className="rounded-2xl bg-red-600 px-4 py-2 text-sm font-black text-white transition hover:opacity-90"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Protected>
  );
}
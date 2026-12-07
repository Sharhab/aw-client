"use client";

type ReverseGeocodeResult = {
  features?: Array<{
    properties?: {
      name?: string;
      street?: string;
      housenumber?: string;
      district?: string;
      suburb?: string;
      city?: string;
      town?: string;
      village?: string;
      county?: string;
      state?: string;
      country?: string;
    };
  }>;
};

async function getReadableLocation(latitude: number, longitude: number): Promise<string> {
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    lang: "en",
  });
  const response = await fetch(`https://photon.komoot.io/reverse?${params.toString()}`);
  if (!response.ok) throw new Error("Address lookup service is unavailable.");
  const data = (await response.json()) as ReverseGeocodeResult;
  const place = data.features?.[0]?.properties;
  if (!place) throw new Error("No readable address was found for this GPS location.");

  const street = [place.housenumber, place.street || place.name].filter(Boolean).join(" ");
  const area = place.suburb || place.district || place.county;
  const city = place.city || place.town || place.village;
  const parts = [street, area, city, place.state, place.country]
    .filter((part, index, all): part is string => Boolean(part) && all.indexOf(part) === index);
  return parts.join(", ");
}

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Protected from "../../components/Protecteed";
import Topbar from "../../components/Topber";
import api from "../../lib/api";

type Category = {
  _id: string;
  key: string;
  title: string;
  subtitle?: string;
  isActive?: boolean;
};

export default function NewShopPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryKey, setCategoryKey] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [popularFoodsText, setPopularFoodsText] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const [logoUrl, setLogoUrl] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [locationLat, setLocationLat] = useState("");
  const [locationLng, setLocationLng] = useState("");
  const [riderPhone, setRiderPhone] = useState("");

  const [locating, setLocating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.isActive !== false),
    [categories]
  );

  useEffect(() => {
    const load = async () => {
      try {
        setPageLoading(true);
        setErr(null);

        const res = await api.get("/admin/categories");
        const list: Category[] = Array.isArray(res.data) ? res.data : [];
        setCategories(list);

        const first = list.find((c) => c.isActive !== false) || list[0];
        if (first) setCategoryKey(first.key);
      } catch (e: any) {
        setErr(
          e?.response?.data?.message ||
            "Failed to load categories. Please check tenant selection."
        );
      } finally {
        setPageLoading(false);
      }
    };

    load();
  }, []);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setErr(null);

      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/upload/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setLogoUrl(res.data.url || res.data.path || "");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  function detectPickupLocation() {
    if (!("geolocation" in navigator)) {
      setErr("GPS location is not supported by this browser.");
      return;
    }
    setLocating(true);
    setErr(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setLocationLat(String(latitude));
        setLocationLng(String(longitude));
        try {
          const readableAddress = await getReadableLocation(latitude, longitude);
          setLocationAddress(readableAddress);
        } catch {
          setErr("GPS was captured, but the address name could not be found. You can enter the shop address manually.");
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        setLocating(false);
        setErr(error.code === error.PERMISSION_DENIED
          ? "Location permission was denied. Allow location access in your browser and try again."
          : "Could not detect your location. Check GPS and try again.");
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  }

  async function submit() {
    const cleanName = name.trim();

    if (!cleanName) {
      setErr("Shop name is required.");
      return;
    }

    if (!categoryKey) {
      setErr("Please select a category.");
      return;
    }

    const lat = Number(locationLat);
    const lng = Number(locationLng);
    if (!locationLat.trim() || !locationLng.trim() || !Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setErr("Enter valid pickup GPS latitude and longitude before creating this shop.");
      return;
    }

    try {
      setLoading(true);
      setErr(null);

      await api.post("/admin/shops", {
        categoryKey,
        name: cleanName,
        description: description?.trim() || "",
        popularFoods: popularFoodsText.split(/\r?\n/).map((food) => food.trim()).filter(Boolean).slice(0, 20),
        isOpen,
        logoUrl: logoUrl || "",
        riderPhone: riderPhone.trim(),
        location: {
          address: locationAddress.trim() || "",
          lat,
          lng,
        },
      });

      router.push("/shops");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to create shop");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                Create Shop
              </h1>
              <p className="mt-1 text-base font-semibold text-gray-700">
                Add a vendor inside a category for this tenant.
              </p>
            </div>

            <button
              onClick={() => router.push("/shops")}
              className="shrink-0 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-extrabold text-gray-900 hover:bg-gray-100"
            >
              Back to Shops
            </button>
          </div>

          {err && (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">
              <div className="font-extrabold">Fix this</div>
              <div className="mt-1 text-sm font-semibold">{err}</div>
            </div>
          )}

          <div className="mt-6 rounded-3xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
            <div className="px-5 py-4 border-b bg-gray-50">
              <div className="text-sm font-extrabold text-gray-900">
                Shop Details
              </div>
              <div className="text-xs font-semibold text-gray-700 mt-1">
                Fields marked * are required.
              </div>
            </div>

            <div className="p-5 grid gap-5">
              <div>
                <label className="block text-sm font-extrabold text-gray-900">
                  Category <span className="text-red-600">*</span>
                </label>

                {pageLoading ? (
                  <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700">
                    Loading categories…
                  </div>
                ) : (
                  <select
                    value={categoryKey}
                    onChange={(e) => setCategoryKey(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black focus:border-black"
                  >
                    {activeCategories.length === 0 ? (
                      <option value="">No active categories (create one first)</option>
                    ) : (
                      activeCategories
                        .map((c) => (
                          <option key={c._id} value={c.key}>
                            {c.title}
                          </option>
                        ))
                    )}
                  </select>
                )}

                <p className="mt-2 text-xs font-semibold text-gray-600">
                  Tip: Categories are tenant-scoped. If the list is empty, switch
                  tenant or create categories first.
                </p>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-900">
                  Shop Name <span className="text-red-600">*</span>
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Waziri Kitchen"
                  className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                />
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-900">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description…"
                  className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black min-h-[120px]"
                />
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-900">Popular Foods / Food Examples</label>
                <textarea value={popularFoodsText} onChange={(e) => setPopularFoodsText(e.target.value)} placeholder={"Jollof Rice\nFried Rice\nGrilled Chicken\nShawarma"} className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 min-h-[110px]" />
                <p className="mt-1 text-xs font-semibold text-gray-600">Enter one food per line (up to 20). These are examples only; do not add prices.</p>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-900">
                  Shop Address
                </label>
                <input
                  value={locationAddress}
                  onChange={(e) => setLocationAddress(e.target.value)}
                  placeholder="e.g. Kano, Nigeria"
                  className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black focus:border-black"
                />
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="font-extrabold text-gray-900">Restaurant pickup GPS *</div>
                <p className="mt-1 text-xs font-semibold text-gray-700">Stand at the restaurant and detect its current GPS location. These coordinates calculate customer delivery distance and fee.</p>
                <button type="button" onClick={detectPickupLocation} disabled={locating} className="mt-3 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-60">
                  {locating ? "Detecting GPS location…" : "Detect Current Location"}
                </button>
                {locationLat && locationLng && <p className="mt-2 text-xs font-bold text-emerald-800">GPS captured: {locationLat}, {locationLng}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-extrabold text-gray-900">Pickup Latitude *</label>
                  <input type="number" step="any" value={locationLat} onChange={(e) => setLocationLat(e.target.value)} placeholder="e.g. 10.5105" className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-gray-900">Pickup Longitude *</label>
                  <input type="number" step="any" value={locationLng} onChange={(e) => setLocationLng(e.target.value)} placeholder="e.g. 7.4165" className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-900" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-extrabold text-gray-900">Assigned Rider Phone</label>
                <input type="tel" value={riderPhone} onChange={(e) => setRiderPhone(e.target.value)} placeholder="e.g. 08012345678" className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-900" />
                <p className="mt-1 text-xs font-semibold text-gray-600">Customers can call this number from their order tracking screen.</p>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-900">
                  Shop Image
                </label>

                <div className="mt-2 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="block w-full cursor-pointer text-sm text-gray-700 file:mr-4 file:rounded-xl file:border-0 file:bg-black file:px-4 file:py-2 file:font-semibold file:text-white hover:file:opacity-90"
                  />

                  {uploading && (
                    <p className="mt-3 text-sm font-semibold text-amber-700">
                      Uploading image...
                    </p>
                  )}

                  {logoUrl && (
                    <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-3">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                        Preview
                      </p>
                      <img
                        src={logoUrl}
                        alt="Shop preview"
                        className="h-44 w-full rounded-2xl object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold text-gray-900">
                    Shop Status
                  </div>
                  <div className="text-xs font-semibold text-gray-700 mt-1">
                    Toggle whether customers can place orders right now.
                  </div>
                </div>

                <label className="flex items-center gap-3 select-none">
                  <input
                    id="isOpen"
                    type="checkbox"
                    checked={isOpen}
                    onChange={(e) => setIsOpen(e.target.checked)}
                    className="h-5 w-5 accent-black"
                  />
                  <span className="text-sm font-extrabold text-gray-900">
                    {isOpen ? "Open" : "Closed"}
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:justify-end pt-2">
                <button
                  onClick={() => router.push("/shops")}
                  className="rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-extrabold text-gray-900 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  disabled={loading || pageLoading || !categoryKey || uploading}
                  onClick={submit}
                  className="rounded-2xl bg-black text-white px-5 py-3 text-sm font-extrabold hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Creating…" : "Create Shop"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 text-xs font-semibold text-gray-700">
            If you still see “Missing tenant scope”, select a tenant in the
            topbar first.
          </div>
        </div>
      </div>
    </Protected>
  );
}
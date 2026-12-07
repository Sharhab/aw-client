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

import { ChangeEvent, useEffect, useState } from "react";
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
  const [popularFoodsText, setPopularFoodsText] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [logoUrl, setLogoUrl] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [locationLat, setLocationLat] = useState("");
  const [locationLng, setLocationLng] = useState("");
  const [riderPhone, setRiderPhone] = useState("");
  const [uploading, setUploading] = useState(false);
  const [locating, setLocating] = useState(false);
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
        setPopularFoodsText(Array.isArray(s.popularFoods) ? s.popularFoods.join("\n") : "");
        setIsOpen(!!s.isOpen);
        setLogoUrl(s.logoUrl || "");
        setLocationAddress(s.location?.address || "");
        setLocationLat(s.location?.lat != null ? String(s.location.lat) : "");
        setLocationLng(s.location?.lng != null ? String(s.location.lng) : "");
        setRiderPhone(s.riderPhone || "");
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

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return alert("Please select an image file.");
    if (file.size > 8 * 1024 * 1024) return alert("Image must be below 8MB.");
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post("/upload/image", formData, { headers: { "Content-Type": "multipart/form-data" } });
      setLogoUrl(res.data.url || "");
    } catch (e: any) {
      alert(e?.response?.data?.message || "Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function detectPickupLocation() {
    if (!("geolocation" in navigator)) {
      alert("GPS location is not supported by this browser.");
      return;
    }
    setLocating(true);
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
          alert("GPS was captured, but the address name could not be found. You can enter the shop address manually.");
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        setLocating(false);
        alert(error.code === error.PERMISSION_DENIED
          ? "Location permission was denied. Allow location access in your browser and try again."
          : "Could not detect your location. Check GPS and try again.");
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  }

  async function save() {
    if (!name.trim()) return alert("Name is required");

    try {
      setSaving(true);
      await api.put(`/admin/shops/${id}`, {
        categoryKey, name, description, popularFoods: popularFoodsText.split(/\r?\n/).map((food) => food.trim()).filter(Boolean).slice(0, 20), isOpen, logoUrl, riderPhone,
        location: {
          address: locationAddress.trim(),
          ...(locationLat.trim() && locationLng.trim() ? { lat: Number(locationLat), lng: Number(locationLng) } : {}),
        },
      });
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

            <div className="mt-4 text-sm font-extrabold text-gray-500">Popular Foods / Food Examples</div>
            <textarea value={popularFoodsText} onChange={(e) => setPopularFoodsText(e.target.value)} placeholder={"Jollof Rice\nFried Rice\nGrilled Chicken\nShawarma"} className="mt-2 w-full rounded-xl border px-3 py-2 min-h-[110px]" />
            <p className="mt-1 text-xs text-gray-500">One food per line, up to 20. Displayed as examples without prices.</p>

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

            <div className="mt-4 text-sm font-extrabold text-gray-500">Shop Address</div>
            <input value={locationAddress} onChange={(e) => setLocationAddress(e.target.value)} placeholder="Shop pickup address" className="mt-2 w-full rounded-xl border px-3 py-2" />

            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="font-extrabold text-gray-900">Restaurant pickup GPS</div>
              <p className="mt-1 text-xs text-gray-700">Stand at the restaurant and detect its current GPS location to update the pickup point used for delivery distance and fees.</p>
              <button type="button" onClick={detectPickupLocation} disabled={locating} className="mt-3 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-60">
                {locating ? "Detecting GPS location…" : "Detect Current Location"}
              </button>
              {locationLat && locationLng && <p className="mt-2 text-xs font-bold text-emerald-800">GPS coordinates: {locationLat}, {locationLng}</p>}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-sm font-extrabold text-gray-500">Pickup Latitude</label>
                <input type="number" step="any" value={locationLat} onChange={(e) => setLocationLat(e.target.value)} placeholder="Latitude" className="mt-2 w-full rounded-xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-sm font-extrabold text-gray-500">Pickup Longitude</label>
                <input type="number" step="any" value={locationLng} onChange={(e) => setLocationLng(e.target.value)} placeholder="Longitude" className="mt-2 w-full rounded-xl border px-3 py-2" />
              </div>
            </div>

            <div className="mt-4 text-sm font-extrabold text-gray-500">Assigned Rider Phone</div>
            <input type="tel" value={riderPhone} onChange={(e) => setRiderPhone(e.target.value)} placeholder="08012345678" className="mt-2 w-full rounded-xl border px-3 py-2" />
            <p className="mt-1 text-xs text-gray-500">Shown to customers on their order tracking screen.</p>

            <div className="mt-4 text-sm font-extrabold text-gray-500">Shop Image (Cloudinary)</div>
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={handleFileUpload} disabled={uploading} className="mt-2 block w-full text-sm" />
            {uploading && <p className="mt-2 text-sm font-bold text-amber-600">Uploading image…</p>}
            {logoUrl && <div className="mt-3 flex items-center gap-3"><img src={logoUrl} alt="Shop image preview" className="h-20 w-20 rounded-xl object-cover" /><button type="button" onClick={() => setLogoUrl("")} className="text-sm font-bold text-red-600">Remove image</button></div>}

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => router.push("/shops")}
                className="rounded-xl border px-4 py-2 font-extrabold hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                disabled={saving || uploading}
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
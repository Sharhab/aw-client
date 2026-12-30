"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type FleetBike = {
  _id: string;
  fleetCode: string;
  registrationNumber: string;
  makeModel?: string;
  color?: string;
  trackerImei: string;
  simNumber?: string;
  assignedRiderName?: string;
  assignedRiderPhone?: string;
  status: "active" | "maintenance" | "inactive" | "stolen";
  tracker?: {
    online: boolean;
    lastUpdate?: string | null;
    position?: {
      latitude: number;
      longitude: number;
      speedKnots: number;
      fixTime?: string;
      ignition?: boolean | null;
      batteryLevel?: number | null;
      address?: string;
    } | null;
  };
};

const emptyForm = {
  fleetCode: "", registrationNumber: "", makeModel: "", color: "",
  trackerImei: "", simNumber: "", assignedRiderName: "", assignedRiderPhone: "",
};

function formatDate(value?: string | null) {
  if (!value) return "No GPS report yet";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown" : date.toLocaleString();
}

function statusStyle(status: string) {
  if (status === "active") return "bg-emerald-100 text-emerald-800";
  if (status === "maintenance") return "bg-amber-100 text-amber-800";
  if (status === "stolen") return "bg-red-100 text-red-800";
  return "bg-slate-200 text-slate-700";
}

export default function FleetPage() {
  const [items, setItems] = useState<FleetBike[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [selectedBikeId, setSelectedBikeId] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      const response = await api.get("/admin/fleet");
      const bikes: FleetBike[] = Array.isArray(response.data) ? response.data : [];
      try {
        const live = await api.get("/admin/fleet/tracking/live");
        setItems(Array.isArray(live.data) ? live.data : bikes);
      } catch {
        setItems(bikes);
      }
    } catch (e: any) {
      setError(e?.response?.data?.message || "Unable to load fleet records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = window.setInterval(load, 20000);
    return () => window.clearInterval(timer);
  }, [load]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((bike) =>
      [bike.fleetCode, bike.registrationNumber, bike.makeModel, bike.assignedRiderName, bike.trackerImei]
        .join(" ").toLowerCase().includes(query)
    );
  }, [items, search]);

  const online = items.filter((bike) => bike.tracker?.online).length;
  const withFix = items.filter((bike) => bike.tracker?.position).length;
  const moving = items.filter((bike) => Number(bike.tracker?.position?.speedKnots || 0) > 1).length;
  const selectedBike = items.find((bike) => bike._id === selectedBikeId && bike.tracker?.position) || items.find((bike) => bike.tracker?.position) || null;

  async function createBike() {
    if (!form.fleetCode.trim() || !form.registrationNumber.trim() || !/^\d{14,17}$/.test(form.trackerImei.trim())) {
      setError("Enter a Fleet ID, registration number and valid 14–17 digit tracker IMEI.");
      return;
    }
    try {
      setSaving(true);
      setError("");
      await api.post("/admin/fleet", form);
      setForm(emptyForm);
      setShowForm(false);
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.message || "Unable to register this bike.");
    } finally {
      setSaving(false);
    }
  }

  async function setStatus(bike: FleetBike, status: FleetBike["status"]) {
    try {
      await api.put("/admin/fleet/" + bike._id, { status });
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.message || "Unable to update bike status.");
    }
  }

  return (
    <Protected>
      <Topbar />
      <main className="min-h-screen bg-slate-100 text-slate-950">
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
          <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-black p-6 text-white shadow-xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-widest">AW Delivery Operations</span>
                <h1 className="mt-4 text-3xl font-black sm:text-4xl">Fleet Management</h1>
                <p className="mt-2 max-w-2xl text-sm font-medium text-slate-300">Manage physical motorcycles, pair GPS tracker IMEIs and monitor the latest device reports.</p>
              </div>
              <button onClick={() => setShowForm((value) => !value)} className="rounded-2xl bg-emerald-500 px-5 py-3 font-black text-slate-950 hover:bg-emerald-400">
                {showForm ? "Close form" : "+ Register motorcycle"}
              </button>
            </div>
          </section>

          {error && <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">{error}</div>}

          {showForm && (
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-black">Register physical motorcycle</h2>
              <p className="mt-1 text-sm font-medium text-slate-500">The tracker must already be configured to report to the AW GPS server.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {([
                  ["fleetCode", "Fleet ID *", "AW-BIKE-001"],
                  ["registrationNumber", "Registration number *", "KAD-123-XY"],
                  ["makeModel", "Make / model", "Bajaj Boxer"],
                  ["color", "Colour", "Black"],
                  ["trackerImei", "GPS tracker IMEI *", "15-digit IMEI"],
                  ["simNumber", "Tracker SIM number", "+234..."],
                  ["assignedRiderName", "Assigned rider", "Rider full name"],
                  ["assignedRiderPhone", "Rider phone", "080..."],
                ] as const).map(([key, label, placeholder]) => (
                  <label key={key} className="text-sm font-extrabold text-slate-700">
                    {label}
                    <input value={form[key]} onChange={(event) => setForm((previous) => ({ ...previous, [key]: event.target.value }))} placeholder={placeholder} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-semibold text-slate-900 outline-none focus:border-slate-900" />
                  </label>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button disabled={saving} onClick={createBike} className="rounded-xl bg-slate-950 px-5 py-3 font-black text-white disabled:opacity-50">{saving ? "Registering..." : "Save motorcycle and pair tracker"}</button>
                <button onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-5 py-3 font-bold">Cancel</button>
              </div>
            </section>
          )}

          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Registered bikes", items.length],
              ["Trackers online", online],
              ["Reporting GPS position", withFix],
              ["Currently moving", moving],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-black uppercase tracking-widest text-slate-500">{label}</div>
                <div className="mt-2 text-3xl font-black">{value}</div>
              </div>
            ))}
          </section>

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black">Live fleet map</h2>
                <p className="mt-1 text-sm font-medium text-slate-500">Map displays the latest reported GPS fix for the selected motorcycle.</p>
              </div>
              {selectedBike && <div className="text-sm font-black text-slate-700">{selectedBike.fleetCode} · {selectedBike.registrationNumber}</div>}
            </div>
            {selectedBike?.tracker?.position ? (
              <iframe
                title="AW Delivery motorcycle GPS location"
                src={`https://maps.google.com/maps?q=${selectedBike.tracker.position.latitude},${selectedBike.tracker.position.longitude}&z=15&output=embed`}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="grid h-64 place-items-center bg-slate-50 px-6 text-center text-sm font-semibold text-slate-500">
                No GPS coordinates received yet. The map will appear after a registered tracker reports its first valid position.
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black">Motorcycle fleet</h2>
                <p className="mt-1 text-sm font-medium text-slate-500">GPS status refreshes every 20 seconds.</p>
              </div>
              <div className="flex gap-2">
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search fleet..." className="min-w-0 rounded-xl border border-slate-200 px-3 py-2 font-semibold" />
                <button onClick={load} className="rounded-xl bg-slate-950 px-4 py-2 font-black text-white">Refresh</button>
              </div>
            </div>

            {loading ? <p className="py-12 text-center font-bold text-slate-500">Loading fleet...</p> : filtered.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                <div className="text-4xl">🏍️</div>
                <h3 className="mt-3 font-black">No motorcycles registered</h3>
                <p className="mt-1 text-sm text-slate-500">Register a physical bike and pair its GPS tracker to begin.</p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {filtered.map((bike) => {
                  const position = bike.tracker?.position;
                  const mapUrl = position ? "https://www.google.com/maps?q=" + position.latitude + "," + position.longitude : "";
                  return (
                    <article key={bike._id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-black uppercase tracking-widest text-slate-500">{bike.fleetCode}</div>
                          <h3 className="mt-1 text-xl font-black">{bike.registrationNumber}</h3>
                          <p className="text-sm font-semibold text-slate-500">{[bike.makeModel, bike.color].filter(Boolean).join(" · ") || "Motorcycle"}</p>
                        </div>
                        <span className={"rounded-full px-3 py-1 text-xs font-black " + statusStyle(bike.status)}>{bike.status.toUpperCase()}</span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                        <div><div className="text-xs font-bold text-slate-500">GPS connection</div><div className={"mt-1 font-black " + (bike.tracker?.online ? "text-emerald-700" : "text-red-700")}>{bike.tracker?.online ? "ONLINE" : "OFFLINE"}</div></div>
                        <div><div className="text-xs font-bold text-slate-500">Last report</div><div className="mt-1 font-bold">{formatDate(bike.tracker?.lastUpdate)}</div></div>
                        <div><div className="text-xs font-bold text-slate-500">Assigned rider</div><div className="mt-1 font-bold">{bike.assignedRiderName || "Unassigned"}</div></div>
                        <div><div className="text-xs font-bold text-slate-500">Ignition</div><div className="mt-1 font-bold">{position?.ignition == null ? "Not supported / unknown" : position.ignition ? "ON" : "OFF"}</div></div>
                      </div>
                      {position ? (
                        <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm">
                          <div className="font-black text-emerald-900">Latest GPS fix</div>
                          <div className="mt-1 font-semibold text-emerald-800">{position.latitude.toFixed(6)}, {position.longitude.toFixed(6)}</div>
                          <div className="mt-1 text-xs font-semibold text-emerald-800">Speed: {(Number(position.speedKnots || 0) * 1.852).toFixed(1)} km/h · {formatDate(position.fixTime)}</div>
                          <button onClick={() => setSelectedBikeId(bike._id)} className="mt-2 mr-3 inline-flex font-black text-emerald-900 underline">Show on fleet map</button>
                          {mapUrl && <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex font-black text-emerald-900 underline">Open external map ↗</a>}
                        </div>
                      ) : <div className="mt-3 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">Waiting for the tracker to send its first GPS position.</div>}
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button onClick={() => setStatus(bike, "active")} className="rounded-lg bg-emerald-100 px-3 py-2 text-xs font-black text-emerald-800">Set active</button>
                        <button onClick={() => setStatus(bike, "maintenance")} className="rounded-lg bg-amber-100 px-3 py-2 text-xs font-black text-amber-800">Maintenance</button>
                        <button onClick={() => setStatus(bike, "inactive")} className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-black text-slate-700">Deactivate</button>
                        <button onClick={() => setStatus(bike, "stolen")} className="rounded-lg bg-red-100 px-3 py-2 text-xs font-black text-red-800">Mark stolen</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
          <p className="text-xs font-medium text-slate-500">GPS data depends on tracker installation, SIM data service, device configuration and network coverage. Missing ignition or battery fields are shown as unknown when the tracker does not report them.</p>
        </div>
      </main>
    </Protected>
  );
}

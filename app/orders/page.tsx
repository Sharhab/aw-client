"use client";

import { useEffect, useMemo, useState } from "react";
import Protected from "../components/Protecteed";
import Topbar from "../components/Topber";
import api from "../lib/api";

type OrderItem = {
  itemId: string;
  name: string;
  price: number;
  qty: number;
  imageUrl?: string;
};

type Order = {
  _id: string;
  shopId?: string | null;
  type?: "shop" | "rider" | "restaurant_delivery";
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  note?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: "cash" | "paystack" | "flutterwave";
  paymentStatus: "pending" | "paid" | "failed";
  orderStatus:
    | "pending"
    | "confirmed"
    | "preparing"
    | "ready"
    | "out_for_delivery"
    | "delivered"
    | "cancelled";
  rider?: any;
  assignedRiderName?: string;
  assignedRiderPhone?: string;
  createdAt: string;
};

const ORDER_STATUSES: Order["orderStatus"][] = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const PAYMENT_STATUSES: Order["paymentStatus"][] = ["pending", "paid", "failed"];

function statusColor(status: string) {
  if (status === "paid") return "bg-emerald-100 text-emerald-800";
  if (status === "failed") return "bg-red-100 text-red-800";
  if (status === "pending") return "bg-amber-100 text-amber-800";
  return "bg-slate-100 text-slate-800";
}

function orderStatusColor(status: string) {
  if (status === "delivered") return "bg-emerald-100 text-emerald-800";
  if (status === "cancelled") return "bg-red-100 text-red-800";
  if (status === "out_for_delivery") return "bg-blue-100 text-blue-800";
  return "bg-purple-100 text-purple-800";
}

export default function OrdersPage() {
  const [items, setItems] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [riderDrafts, setRiderDrafts] = useState<Record<string, { name: string; phone: string }>>({});

  async function load() {
    try {
      setLoading(true);
      const params: Record<string, string> = {};
      if (filterStatus) params.status = filterStatus;

      const res = await api.get("/admin/orders", { params });
      setItems(res.data || []);
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to load orders");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [filterStatus]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;

    return items.filter((order) =>
      [
        order.customerName,
        order.customerPhone,
        order.deliveryAddress,
        order.orderStatus,
        order.paymentStatus,
        ...(order.items || []).map((i) => i.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [items, search]);

  async function updateOrder(
    id: string,
    updates: Partial<Pick<Order, "orderStatus" | "paymentStatus">>
  ) {
    try {
      setBusyId(id);
      const res = await api.put(`/admin/orders/${id}/status`, updates);

      setItems((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to update order");
    } finally {
      setBusyId(null);
    }
  }

  async function assignRider(order: Order) {
    const draft = riderDrafts[order._id] || {
      name: order.assignedRiderName || "",
      phone: order.assignedRiderPhone || "",
    };
    if (!draft.name.trim() || !draft.phone.trim()) {
      alert("Enter the assigned rider name and phone number.");
      return;
    }
    try {
      setBusyId(order._id);
      const res = await api.put(`/admin/orders/${order._id}/status`, {
        assignedRiderName: draft.name.trim(),
        assignedRiderPhone: draft.phone.trim(),
      });
      setItems((prev) => prev.map((item) => item._id === order._id ? res.data : item));
      alert("Rider assigned. The customer can now see the rider contact in tracking.");
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to assign rider");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Protected>
      <Topbar />

      <div className="min-h-screen bg-slate-100 text-slate-950">
        <div className="mx-auto max-w-6xl p-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-black p-6 text-white shadow-xl">
            <h1 className="text-3xl font-black text-white">Orders Dashboard</h1>
            <p className="mt-2 font-semibold text-slate-300">
              Monitor and manage all incoming customer orders in real-time.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <input
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-950 outline-none placeholder:text-slate-400 focus:border-slate-950 focus:ring-4 focus:ring-slate-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders..."
            />

            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-950 outline-none focus:border-slate-950 focus:ring-4 focus:ring-slate-200"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <button
              onClick={load}
              className="rounded-2xl bg-slate-950 py-3 font-black text-white shadow-sm transition hover:opacity-90"
            >
              Refresh
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 font-black text-slate-900 shadow-sm">
                Loading...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-xl font-black text-slate-950">No orders yet</div>
                <p className="mt-1 font-semibold text-slate-600">
                  Orders will appear here when customers check out.
                </p>
              </div>
            ) : (
              filteredItems.map((order) => (
                <div
                  key={order._id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 text-slate-950 shadow-sm"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                        {order.type === "rider" ? "Rider Order" : order.type === "restaurant_delivery" ? "Restaurant Delivery" : "Shop Order"}
                      </div>
                      <div className="mt-1 text-2xl font-black text-slate-950">
                        ₦{Number(order.total || 0).toLocaleString()}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${statusColor(
                          order.paymentStatus
                        )}`}
                      >
                        payment: {order.paymentStatus}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${orderStatusColor(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                    <div className="font-black text-slate-950">
                      {order.customerName || "Customer"}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-700">
                      Phone: {order.customerPhone || "—"}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-700">
                      Address: {order.deliveryAddress || "—"}
                    </div>
                    {!!order.note && (
                      <div className="mt-1 text-sm font-semibold text-slate-600">
                        Note: {order.note}
                      </div>
                    )}
                  </div>

                  {(order.type === "rider" || order.type === "restaurant_delivery") && (
                    <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                      <div className="font-black text-emerald-950">Assign delivery rider</div>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <input
                          value={(riderDrafts[order._id] || { name: order.assignedRiderName || "", phone: order.assignedRiderPhone || "" }).name}
                          onChange={(e) => setRiderDrafts((prev) => ({ ...prev, [order._id]: { name: e.target.value, phone: prev[order._id]?.phone ?? order.assignedRiderPhone ?? "" } }))}
                          placeholder="Rider full name"
                          className="rounded-xl border border-emerald-200 bg-white px-3 py-3 font-semibold text-slate-900"
                        />
                        <input
                          value={(riderDrafts[order._id] || { name: order.assignedRiderName || "", phone: order.assignedRiderPhone || "" }).phone}
                          onChange={(e) => setRiderDrafts((prev) => ({ ...prev, [order._id]: { name: prev[order._id]?.name ?? order.assignedRiderName ?? "", phone: e.target.value } }))}
                          placeholder="Rider phone number"
                          type="tel"
                          className="rounded-xl border border-emerald-200 bg-white px-3 py-3 font-semibold text-slate-900"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={busyId === order._id}
                        onClick={() => assignRider(order)}
                        className="mt-3 rounded-xl bg-emerald-700 px-4 py-3 font-black text-white disabled:opacity-50"
                      >
                        {busyId === order._id ? "Saving…" : "Save rider assignment"}
                      </button>
                      <p className="mt-2 text-xs font-semibold text-emerald-900">Saved rider contact becomes visible to the customer on the private tracking screen.</p>
                    </div>
                  )}

                  {(order.type === "rider" || order.type === "restaurant_delivery") && (
                    <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                      <div className="font-black text-blue-950">🛵 Rider Details</div>
                      <div className="mt-2 space-y-1 text-sm font-bold text-blue-900">
                        <div>Bike: {order.rider?.bike?.name || "—"}</div>
                        <div>Pickup: {order.rider?.pickup?.address || "—"}</div>
                        <div>Dropoff: {order.rider?.dropoff?.address || "—"}</div>
                        <div>
                          Distance:{" "}
                          {order.rider?.distanceKm
                            ? `${Number(order.rider.distanceKm).toFixed(1)} km`
                            : "—"}
                        </div>
                      </div>
                    </div>
                  )}

                  {order.items?.length > 0 && (
                    <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                      <div className="mb-3 font-black text-slate-950">Items</div>
                      {order.items.map((item, idx) => (
                        <div
                          key={`${order._id}-${idx}`}
                          className="flex justify-between gap-3 border-b border-slate-200 py-2 text-sm last:border-b-0"
                        >
                          <span className="font-bold text-slate-700">
                            {item.name} × {item.qty}
                          </span>
                          <span className="font-black text-slate-950">
                            ₦{(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <select
                      className="rounded-2xl border border-slate-200 bg-white px-3 py-3 font-bold text-slate-950 outline-none"
                      value={order.orderStatus}
                      disabled={busyId === order._id}
                      onChange={(e) =>
                        updateOrder(order._id, {
                          orderStatus: e.target.value as Order["orderStatus"],
                        })
                      }
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    <select
                      className="rounded-2xl border border-slate-200 bg-white px-3 py-3 font-bold text-slate-950 outline-none"
                      value={order.paymentStatus}
                      disabled={busyId === order._id}
                      onChange={(e) =>
                        updateOrder(order._id, {
                          paymentStatus: e.target.value as Order["paymentStatus"],
                        })
                      }
                    >
                      {PAYMENT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-3 text-xs font-bold text-slate-400">
                    Order ID: {order._id}
                  </div>

                  {busyId === order._id && (
                    <div className="mt-2 text-xs font-black text-slate-500">
                      Updating...
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Protected>
  );
}
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Protected from "../../components/Protecteed";
import Topbar from "../../components/Topber";
import api from "../../lib/api";

type OrderLine = {
  itemId?: string;
  name: string;
  price: number;
  qty: number;
};

type Customer = {
  name?: string;
  phone?: string;
  email?: string;
};

type Shop = {
  _id?: string | null;
  name?: string;
};

type Order = {
  _id: string;
  orderNumber?: string;
  type: "shop" | "rider";
  customer?: Customer;
  shop?: Shop | null;
  lines: OrderLine[];
  amount: number;
  status:
    | "pending"
    | "paid"
    | "preparing"
    | "picked"
    | "delivering"
    | "delivered"
    | "cancelled";
  address: string;
  note?: string;
  paystackRef?: string;
  createdAt: string;
  updatedAt?: string;
};

const statusOptions: Order["status"][] = [
  "pending",
  "paid",
  "preparing",
  "picked",
  "delivering",
  "delivered",
  "cancelled",
];

function formatMoney(amount: number) {
  return `₦${Number(amount || 0).toLocaleString()}`;
}

function formatDate(date?: string) {
  if (!date) return "-";
  return new Date(date).toLocaleString();
}

function getStatusClasses(status: Order["status"]) {
  switch (status) {
    case "pending":
      return "bg-yellow-500/15 text-yellow-300 border border-yellow-400/20";
    case "paid":
      return "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20";
    case "preparing":
      return "bg-purple-500/15 text-purple-300 border border-purple-400/20";
    case "picked":
      return "bg-sky-500/15 text-sky-300 border border-sky-400/20";
    case "delivering":
      return "bg-indigo-500/15 text-indigo-300 border border-indigo-400/20";
    case "delivered":
      return "bg-green-500/15 text-green-300 border border-green-400/20";
    case "cancelled":
      return "bg-rose-500/15 text-rose-300 border border-rose-400/20";
    default:
      return "bg-white/10 text-white border border-white/10";
  }
}

function Step({
  label,
  active,
  done,
}: {
  label: string;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={[
          "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold",
          done
            ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-300"
            : active
            ? "border-fuchsia-400/30 bg-fuchsia-500/20 text-fuchsia-300"
            : "border-white/10 bg-white/5 text-gray-400",
        ].join(" ")}
      >
        {done ? "✓" : "•"}
      </div>
      <div className={done || active ? "text-white" : "text-gray-500"}>
        {label}
      </div>
    </div>
  );
}

export default function SingleOrderPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  async function loadOrder() {
    try {
      setErr(null);
      setLoading(true);
      const res = await api.get(`/admin/orders/${id}`);
      setOrder(res.data);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to load order");
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) loadOrder();
  }, [id]);

  async function updateStatus(status: Order["status"]) {
    if (!order) return;

    try {
      setUpdating(true);
      await api.put(`/admin/orders/${order._id}/status`, { status });
      setOrder((prev) => (prev ? { ...prev, status } : prev));
    } catch (e: any) {
      alert(e?.response?.data?.message || "Failed to update status");
    } finally {
      setUpdating(false);
    }
  }

  const subtotal = useMemo(() => {
    return (order?.lines || []).reduce(
      (sum, line) => sum + Number(line.price || 0) * Number(line.qty || 0),
      0
    );
  }, [order]);

  const flow = [
    "pending",
    "paid",
    "preparing",
    "picked",
    "delivering",
    "delivered",
  ] as const;

  const currentIndex =
    order && order.status !== "cancelled" ? flow.indexOf(order.status as any) : -1;

  return (
    <Protected>
      <Topbar />

      <div className="min-h-[calc(100vh-64px)] bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_30%),linear-gradient(to_bottom_right,_#030712,_#0f172a,_#111827)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              ← Back to Orders
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 lg:grid-cols-[1.5fr_.9fr]">
              <div className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="h-8 w-56 rounded bg-white/10" />
                <div className="mt-4 h-24 rounded bg-white/10" />
                <div className="mt-4 h-56 rounded bg-white/10" />
              </div>
              <div className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="h-8 w-40 rounded bg-white/10" />
                <div className="mt-4 h-64 rounded bg-white/10" />
              </div>
            </div>
          ) : err ? (
            <div className="rounded-3xl border border-red-400/20 bg-red-500/10 px-5 py-4 text-red-100 backdrop-blur-xl">
              <div className="font-extrabold">Something went wrong</div>
              <div className="mt-1 text-sm text-red-100/80">{err}</div>
            </div>
          ) : !order ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-6 text-gray-300">
              Order not found.
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.5fr_.9fr]">
              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                        Auta Waziri Delivery
                      </p>

                      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
                        {order.orderNumber ||
                          `Order #${order._id.slice(-6).toUpperCase()}`}
                      </h1>

                      <div className="mt-3 flex flex-wrap gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>

                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-gray-300">
                          {order.type}
                        </span>

                        {order.paystackRef ? (
                          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                            Paystack linked
                          </span>
                        ) : (
                          <span className="rounded-full border border-yellow-400/20 bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-yellow-300">
                            No paystack ref
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-right">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Total
                      </div>
                      <div className="mt-1 text-2xl font-extrabold text-emerald-300">
                        {formatMoney(order.amount)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h2 className="text-xl font-bold">Order Progress</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Current order journey from creation to delivery.
                  </p>

                  {order.status === "cancelled" ? (
                    <div className="mt-5 rounded-2xl border border-rose-400/20 bg-rose-500/10 p-4 text-rose-200">
                      This order has been cancelled.
                    </div>
                  ) : (
                    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {flow.map((step, index) => (
                        <Step
                          key={step}
                          label={step}
                          active={currentIndex === index}
                          done={currentIndex > index}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h2 className="text-xl font-bold">Ordered Items</h2>

                  <div className="mt-5 space-y-3">
                    {order.lines?.length ? (
                      order.lines.map((line, idx) => (
                        <div
                          key={`${order._id}-${idx}`}
                          className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                        >
                          <div>
                            <div className="font-semibold text-white">
                              {line.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              Qty: {line.qty} · Unit: {formatMoney(line.price)}
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-sm text-gray-500">Line total</div>
                            <div className="font-bold text-white">
                              {formatMoney(
                                Number(line.price || 0) * Number(line.qty || 0)
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-gray-400">
                        No order lines found.
                      </div>
                    )}
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center justify-between py-2 text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="font-semibold text-white">
                        {formatMoney(subtotal)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 py-2 text-sm">
                      <span className="text-gray-400">Total Amount</span>
                      <span className="text-lg font-extrabold text-emerald-300">
                        {formatMoney(order.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h2 className="text-xl font-bold">Customer Details</h2>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Name
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {order.customer?.name || "Unknown Customer"}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Phone
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {order.customer?.phone || "No phone"}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Email
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {order.customer?.email || "No email"}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Delivery Address
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {order.address || "No address"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h2 className="text-xl font-bold">Order Meta</h2>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Shop
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {order.shop?.name || "Unknown Shop"}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Created At
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {formatDate(order.createdAt)}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Updated At
                      </div>
                      <div className="mt-1 font-semibold text-white">
                        {formatDate(order.updatedAt)}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        Paystack Reference
                      </div>
                      <div className="mt-1 break-all font-semibold text-white">
                        {order.paystackRef || "No reference"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h2 className="text-xl font-bold">Update Status</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Change the current order progress.
                  </p>

                  <div className="mt-5">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(e.target.value as Order["status"])
                      }
                      disabled={updating}
                      className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none focus:border-fuchsia-400/40 focus:bg-white/15 disabled:opacity-60"
                    >
                      {statusOptions.map((status) => (
                        <option
                          key={status}
                          value={status}
                          className="bg-gray-900"
                        >
                          {status}
                        </option>
                      ))}
                    </select>

                    <div className="mt-3 text-xs text-gray-500">
                      {updating
                        ? "Updating order..."
                        : "Select the current status for this order."}
                    </div>
                  </div>
                </div>

                {order.note ? (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                    <h2 className="text-xl font-bold">Customer Note</h2>
                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-gray-300">
                      {order.note}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </Protected>
  );
}
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useOrders } from "@/hooks/useOrders";
import OrderCard from "@/components/OrderCard";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import { CARGO_TYPES, CARGO_TYPE_LABELS } from "@/lib/types";
import type { CargoType } from "@/lib/types";

export default function OrdersPage() {
  const { orders, deleteOrder } = useOrders();
  const [search, setSearch] = useState("");
  const [cargoFilter, setCargoFilter] = useState<CargoType | "all">("all");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return orders.filter((o) => {
      if (cargoFilter !== "all" && o.cargoType !== cargoFilter) return false;
      if (q) {
        const matchesName = o.recipientName.toLowerCase().includes(q);
        const matchesCity = o.destinationCity.toLowerCase().includes(q);
        if (!matchesName && !matchesCity) return false;
      }
      return true;
    });
  }, [orders, search, cargoFilter]);

  function handleConfirmDelete() {
    if (deleteTarget) {
      deleteOrder(deleteTarget);
      setDeleteTarget(null);
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">История заявок</h1>
        <Link href="/">
          <Button>Новая заявка</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          aria-label="Поиск по имени получателя или городу"
          placeholder="Поиск по имени получателя или городу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <select
          aria-label="Фильтр по типу груза"
          value={cargoFilter}
          onChange={(e) => setCargoFilter(e.target.value as CargoType | "all")}
          className="px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Все типы</option>
          {CARGO_TYPES.map((t) => (
            <option key={t} value={t}>
              {CARGO_TYPE_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg mb-2">Заявок не найдено</p>
          {orders.length === 0 && (
            <Link href="/" className="text-blue-600 hover:underline text-sm">
              Оформить первую заявку
            </Link>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onDelete={(id) => setDeleteTarget(id)}
            />
          ))}
        </div>
      )}

      <Dialog
        open={deleteTarget !== null}
        title="Удаление заявки"
        message="Вы уверены, что хотите удалить эту заявку? Это действие нельзя отменить."
        confirmLabel="Удалить"
        cancelLabel="Отмена"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </main>
  );
}

"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { Order } from "@/lib/types";
import { getOrderById } from "@/lib/storage";
import OrderSummary from "@/components/OrderSummary";
import Button from "@/components/ui/Button";

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [order] = useState<Order | null>(() => getOrderById(params.id) ?? null);

  if (!order) {
    return (
      <main className="max-w-3xl mx-auto p-4 py-8 text-center">
        <p className="text-gray-500 text-lg mb-4">Заявка не найдена</p>
        <Link href="/orders">
          <Button variant="secondary">Назад к списку</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Детали заявки</h1>
        <Link href="/orders">
          <Button variant="secondary">Назад к списку</Button>
        </Link>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <OrderSummary data={order} />
      </div>
    </main>
  );
}

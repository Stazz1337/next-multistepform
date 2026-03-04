"use client";

import Link from "next/link";
import type { Order } from "@/lib/types";
import { CARGO_TYPE_LABELS, ORDER_STATUS_LABELS } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";

interface OrderCardProps {
  order: Order;
  onDelete: (id: string) => void;
}

export default function OrderCard({ order, onDelete }: OrderCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <Link href={`/orders/${order.id}`} className="block">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <span>{order.originCity}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span>{order.destinationCity}</span>
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
            {ORDER_STATUS_LABELS[order.status]}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
          <span>Отправитель: {order.senderName}</span>
          <span>Получатель: {order.recipientName}</span>
          <span>Груз: {CARGO_TYPE_LABELS[order.cargoType]}</span>
          <span>{formatDate(order.createdAt)}</span>
        </div>
      </Link>
      <div className="mt-3 flex justify-end">
        <Button
          variant="danger"
          className="text-sm px-3 py-1"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(order.id);
          }}
        >
          Удалить
        </Button>
      </div>
    </div>
  );
}

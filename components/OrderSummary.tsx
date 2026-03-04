import type { OrderFormData, Order } from "@/lib/types";
import { CARGO_TYPE_LABELS, ORDER_STATUS_LABELS } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface OrderSummaryProps {
  data: OrderFormData | Order;
}

function isOrder(data: OrderFormData | Order): data is Order {
  return "id" in data;
}

export default function OrderSummary({ data }: OrderSummaryProps) {
  const rows: { label: string; value: string }[] = [
    { label: "Отправитель", value: data.senderName },
    { label: "Телефон", value: data.senderPhone },
    { label: "Город отправления", value: data.originCity },
    { label: "Получатель", value: data.recipientName },
    { label: "Город назначения", value: data.destinationCity },
    { label: "Тип груза", value: CARGO_TYPE_LABELS[data.cargoType] },
    { label: "Вес", value: `${data.weight} кг` },
  ];

  if (isOrder(data)) {
    rows.push(
      { label: "Статус", value: ORDER_STATUS_LABELS[data.status] },
      { label: "Дата создания", value: formatDate(data.createdAt) }
    );
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4 divide-y divide-gray-200">
      {rows.map((row) => (
        <div key={row.label} className="flex justify-between py-2 first:pt-0 last:pb-0">
          <span className="text-sm text-gray-500">{row.label}</span>
          <span className="text-sm font-medium text-gray-900">{row.value}</span>
        </div>
      ))}
    </div>
  );
}

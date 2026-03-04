export const CARGO_TYPES = ["documents", "fragile", "regular"] as const;
export type CargoType = (typeof CARGO_TYPES)[number];

export const CARGO_TYPE_LABELS: Record<CargoType, string> = {
  documents: "Документы",
  fragile: "Хрупкое",
  regular: "Обычное",
};

export const ORDER_STATUSES = ["pending", "in_transit", "delivered"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "В ожидании",
  in_transit: "В пути",
  delivered: "Доставлено",
};

export interface OrderFormData {
  senderName: string;
  senderPhone: string;
  originCity: string;
  recipientName: string;
  destinationCity: string;
  cargoType: CargoType;
  weight: number;
  termsAgreed: boolean;
}

export interface Order extends Omit<OrderFormData, "termsAgreed"> {
  id: string;
  status: OrderStatus;
  createdAt: string;
}

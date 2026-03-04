import type { Order } from "./types";

const STORAGE_KEY = "delivery_orders";

export function readOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeOrders(orders: Order[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // localStorage quota exceeded or unavailable — silently fail
  }
}

export function getOrderById(id: string): Order | undefined {
  return readOrders().find((o) => o.id === id);
}

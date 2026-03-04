"use client";

import { useState, useCallback } from "react";
import type { Order } from "@/lib/types";
import { readOrders, writeOrders } from "@/lib/storage";

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(() => readOrders());

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      writeOrders(next);
      return next;
    });
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders((prev) => {
      const next = prev.filter((o) => o.id !== id);
      writeOrders(next);
      return next;
    });
  }, []);

  return { orders, addOrder, deleteOrder };
}

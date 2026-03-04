"use client";

import { useState, useCallback } from "react";
import type { OrderFormData } from "@/lib/types";

const INITIAL_DATA: OrderFormData = {
  senderName: "",
  senderPhone: "",
  originCity: "",
  recipientName: "",
  destinationCity: "",
  cargoType: "regular",
  weight: 1,
  termsAgreed: false,
};

export function useMultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OrderFormData>(INITIAL_DATA);

  const updateFields = useCallback((fields: Partial<OrderFormData>) => {
    setData((prev) => ({ ...prev, ...fields }));
  }, []);

  const next = useCallback(() => setStep((s) => Math.min(s + 1, 3)), []);
  const back = useCallback(() => setStep((s) => Math.max(s - 1, 1)), []);
  const reset = useCallback(() => {
    setStep(1);
    setData(INITIAL_DATA);
  }, []);

  return { step, data, updateFields, next, back, reset };
}

"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Stepper from "@/components/Stepper";
import Step1Form from "@/components/steps/Step1Form";
import Step2Form from "@/components/steps/Step2Form";
import Step3Confirm from "@/components/steps/Step3Confirm";
import Button from "@/components/ui/Button";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";
import { useOrders } from "@/hooks/useOrders";
import { z } from "zod";
import { step1Schema, step2Schema, step3Schema } from "@/lib/schemas";
import { generateId } from "@/lib/utils";
import type { Order, OrderFormData } from "@/lib/types";

const STEPS = ["Отправитель", "Посылка", "Подтверждение"];

export default function HomePage() {
  const router = useRouter();
  const { step, data, updateFields, next, back, reset } = useMultiStepForm();
  const { addOrder } = useOrders();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Wrapper that updates fields AND clears the error for the changed field
  const handleFieldChange = useCallback(
    (fields: Partial<OrderFormData>) => {
      updateFields(fields);
      setErrors((prev) => {
        const next = { ...prev };
        for (const key of Object.keys(fields)) {
          delete next[key];
        }
        return next;
      });
    },
    [updateFields]
  );

  function extractErrors(schema: z.ZodType, value: unknown): Record<string, string> | null {
    const result = schema.safeParse(value);
    if (result.success) return null;
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0]);
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return fieldErrors;
  }

  function validateStep(): boolean {
    let errs: Record<string, string> | null = null;

    if (step === 1) {
      errs = extractErrors(step1Schema, {
        senderName: data.senderName,
        senderPhone: data.senderPhone,
        originCity: data.originCity,
      });
    } else if (step === 2) {
      errs = extractErrors(step2Schema, {
        recipientName: data.recipientName,
        destinationCity: data.destinationCity,
        cargoType: data.cargoType,
        weight: data.weight,
      });

      // Cross-field check: destination ≠ origin
      if (!errs && data.destinationCity.toLowerCase().trim() === data.originCity.toLowerCase().trim()) {
        errs = { destinationCity: "Город назначения должен отличаться от города отправления" };
      }
    } else {
      errs = extractErrors(step3Schema, { termsAgreed: data.termsAgreed });
    }

    if (errs) {
      setErrors(errs);
      return false;
    }

    setErrors({});
    return true;
  }

  function handleNext() {
    if (validateStep()) {
      next();
    }
  }

  function handleSubmit() {
    if (isSubmitting) return;
    if (!validateStep()) return;

    setIsSubmitting(true);

    const order: Order = {
      id: generateId(),
      senderName: data.senderName,
      senderPhone: data.senderPhone,
      originCity: data.originCity,
      recipientName: data.recipientName,
      destinationCity: data.destinationCity,
      cargoType: data.cargoType,
      weight: data.weight,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    setSubmitted(true);
    setIsSubmitting(false);
  }

  function handleNewOrder() {
    reset();
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Заявка отправлена!</h2>
          <p className="text-gray-600 mb-6">Ваша заявка на доставку успешно оформлена.</p>
          <div className="flex flex-col gap-3">
            <Button onClick={handleNewOrder}>Новая заявка</Button>
            <Button variant="secondary" onClick={() => router.push("/orders")}>
              История заявок
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-lg w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Оформление доставки
        </h1>

        <Stepper currentStep={step} steps={STEPS} />

        {step === 1 && (
          <Step1Form data={data} errors={errors} updateFields={handleFieldChange} />
        )}
        {step === 2 && (
          <Step2Form data={data} errors={errors} updateFields={handleFieldChange} />
        )}
        {step === 3 && (
          <Step3Confirm data={data} errors={errors} updateFields={handleFieldChange} />
        )}

        <div className="flex justify-between mt-6">
          {step > 1 ? (
            <Button
              variant="secondary"
              onClick={() => {
                setErrors({});
                back();
              }}
            >
              Назад
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button onClick={handleNext}>Далее</Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              Отправить
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}

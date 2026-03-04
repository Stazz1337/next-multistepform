import { z } from "zod";
import { CARGO_TYPES } from "./types";

export const step1Schema = z.object({
  senderName: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа"),
  senderPhone: z
    .string()
    .min(1, "Телефон обязателен")
    .regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, "Введите номер полностью"),
  originCity: z.string().min(1, "Город отправления обязателен"),
});

export const step2Schema = z.object({
  recipientName: z.string().min(1, "Имя получателя обязательно"),
  destinationCity: z.string().min(1, "Город назначения обязателен"),
  cargoType: z.enum(CARGO_TYPES),
  weight: z
    .number({ error: "Вес должен быть числом" })
    .min(0.1, "Минимальный вес 0.1 кг")
    .max(30, "Максимальный вес 30 кг"),
});

export const step3Schema = z.object({
  termsAgreed: z.literal(true, {
    error: "Необходимо согласиться с условиями",
  }),
});

export const fullOrderSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .refine(
    (data) =>
      data.destinationCity.toLowerCase().trim() !==
      data.originCity.toLowerCase().trim(),
    {
      message: "Город назначения должен отличаться от города отправления",
      path: ["destinationCity"],
    }
  );

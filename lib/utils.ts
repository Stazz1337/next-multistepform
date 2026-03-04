export function generateId(): string {
  return crypto.randomUUID();
}

export function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 0) return "";

  // Normalize: 8 → 7, or prepend 7 if no country code
  if (digits[0] === "8") {
    digits = "7" + digits.slice(1);
  } else if (digits[0] !== "7") {
    digits = "7" + digits;
  }

  // Cap at 11 digits (7 + 10)
  digits = digits.slice(0, 11);

  // Build formatted string progressively
  let result = "+7";
  if (digits.length > 1) result += " (" + digits.slice(1, 4);
  if (digits.length >= 4) result += ") ";
  if (digits.length > 4) result += digits.slice(4, 7);
  if (digits.length > 7) result += "-" + digits.slice(7, 9);
  if (digits.length > 9) result += "-" + digits.slice(9, 11);

  return result;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

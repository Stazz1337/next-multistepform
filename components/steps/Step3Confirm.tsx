import Checkbox from "@/components/ui/Checkbox";
import OrderSummary from "@/components/OrderSummary";
import type { OrderFormData } from "@/lib/types";

interface Step3ConfirmProps {
  data: OrderFormData;
  errors: Record<string, string>;
  updateFields: (fields: Partial<OrderFormData>) => void;
}

export default function Step3Confirm({ data, errors, updateFields }: Step3ConfirmProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-gray-900">Подтверждение</h2>
      <OrderSummary data={data} />
      <Checkbox
        name="termsAgreed"
        label="Я согласен с условиями доставки"
        checked={data.termsAgreed}
        onChange={(e) => updateFields({ termsAgreed: e.target.checked })}
        error={errors.termsAgreed}
      />
    </div>
  );
}

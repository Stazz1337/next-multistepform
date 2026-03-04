import Input from "@/components/ui/Input";
import type { OrderFormData } from "@/lib/types";
import { formatPhone } from "@/lib/utils";

interface Step1FormProps {
  data: OrderFormData;
  errors: Record<string, string>;
  updateFields: (fields: Partial<OrderFormData>) => void;
}

export default function Step1Form({ data, errors, updateFields }: Step1FormProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-gray-900">Отправитель</h2>
      <Input
        label="Имя"
        name="senderName"
        value={data.senderName}
        onChange={(e) => updateFields({ senderName: e.target.value })}
        error={errors.senderName}
        placeholder="Введите имя отправителя"
      />
      <Input
        label="Телефон"
        name="senderPhone"
        type="tel"
        value={data.senderPhone}
        onChange={(e) => updateFields({ senderPhone: formatPhone(e.target.value) })}
        error={errors.senderPhone}
        placeholder="+7 (999) 123-45-67"
      />
      <Input
        label="Город отправления"
        name="originCity"
        value={data.originCity}
        onChange={(e) => updateFields({ originCity: e.target.value })}
        error={errors.originCity}
        placeholder="Введите город"
      />
    </div>
  );
}

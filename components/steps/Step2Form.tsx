import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { OrderFormData } from "@/lib/types";
import { CARGO_TYPES, CARGO_TYPE_LABELS } from "@/lib/types";

interface Step2FormProps {
  data: OrderFormData;
  errors: Record<string, string>;
  updateFields: (fields: Partial<OrderFormData>) => void;
}

const cargoOptions = CARGO_TYPES.map((t) => ({
  value: t,
  label: CARGO_TYPE_LABELS[t],
}));

export default function Step2Form({ data, errors, updateFields }: Step2FormProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-gray-900">Получатель и посылка</h2>
      <Input
        label="Имя получателя"
        name="recipientName"
        value={data.recipientName}
        onChange={(e) => updateFields({ recipientName: e.target.value })}
        error={errors.recipientName}
        placeholder="Введите имя получателя"
      />
      <Input
        label="Город назначения"
        name="destinationCity"
        value={data.destinationCity}
        onChange={(e) => updateFields({ destinationCity: e.target.value })}
        error={errors.destinationCity}
        placeholder="Введите город"
      />
      <Select
        label="Тип груза"
        name="cargoType"
        value={data.cargoType}
        onChange={(e) =>
          updateFields({ cargoType: e.target.value as OrderFormData["cargoType"] })
        }
        options={cargoOptions}
        error={errors.cargoType}
      />
      <Input
        label="Вес, кг"
        name="weight"
        type="number"
        min={0.1}
        max={30}
        step={0.1}
        value={data.weight}
        onChange={(e) => {
          const parsed = parseFloat(e.target.value);
          if (!Number.isNaN(parsed)) {
            updateFields({ weight: parsed });
          }
        }}
        error={errors.weight}
        placeholder="От 0.1 до 30"
      />
    </div>
  );
}

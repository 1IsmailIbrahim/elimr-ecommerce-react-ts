import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IAddress } from "@/interfaces";
import { cn } from "@/lib/utils";

export type AddressDraft = Omit<IAddress, "_id">;

const fields = [
  ["alias", "Label", "Home, Office…"],
  ["phone", "Phone", "01012345678"],
  ["details", "Street address", "12 Nile Corniche, Garden City"],
  ["city", "City", "Cairo"],
  ["postalCode", "Postal code", "11519"],
] as const;

interface AddressFormProps {
  initial?: AddressDraft;
  submitLabel?: string;
  busy?: boolean;
  onSubmit: (value: AddressDraft) => void;
  onCancel?: () => void;
}

const AddressForm = ({ initial, submitLabel = "Save address", busy, onSubmit, onCancel }: AddressFormProps) => {
  const [value, setValue] = useState<AddressDraft>(initial ?? { alias: "", details: "", phone: "", city: "", postalCode: "" });
  const [touched, setTouched] = useState(false);
  const missing = !value.alias || !value.details || !value.city || !value.phone;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!missing) onSubmit(value);
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map(([key, label, placeholder]) => (
        <div key={key} className={cn("grid gap-1.5", key === "details" && "sm:col-span-2")}>
          <Label htmlFor={`addr-${key}`}>
            {label}
            {key !== "postalCode" && <span className="text-muted-foreground"> *</span>}
          </Label>
          <Input
            id={`addr-${key}`}
            value={value[key]}
            placeholder={placeholder}
            aria-invalid={touched && key !== "postalCode" && !value[key]}
            className={cn(touched && key !== "postalCode" && !value[key] && "border-destructive")}
            onChange={(e) => setValue({ ...value, [key]: e.target.value })}
          />
        </div>
      ))}
      <div className="flex items-end gap-2">
        <Button type="submit" disabled={busy}>
          {busy ? "Saving…" : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default AddressForm;

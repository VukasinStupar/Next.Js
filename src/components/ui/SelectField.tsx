import { useId, type ComponentProps } from "react";
import { FieldWrapper } from "./FieldWrapper";

export type SelectOption = { value: string; label: string };

type SelectFieldProps = Omit<ComponentProps<"select">, "id" | "children"> & {
  label: string;
  error?: string;
  options: SelectOption[];
};

export function SelectField({
  label,
  error,
  options,
  defaultValue,
  ...rest
}: SelectFieldProps) {
  const id = useId();
  return (
    <FieldWrapper id={id} label={label} error={error}>
      {/* key: React resetuje formu posle akcije, a novi select kreće od novog defaultValue */}
      <select
        key={String(defaultValue)}
        id={id}
        className="field__control"
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      >
        <option value="">Izaberi…</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

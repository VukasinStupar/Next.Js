import { useId, type ComponentProps } from "react";
import { FieldWrapper } from "./FieldWrapper";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...rest }: TextFieldProps) {
  const id = useId();
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <input
        id={id}
        className="field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </FieldWrapper>
  );
}

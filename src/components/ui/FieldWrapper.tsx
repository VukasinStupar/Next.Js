import type { ReactNode } from "react";
import "./form-fields.css";

type FieldWrapperProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

/** Zajednički okvir za sva polja: labela, kontrola i greška. */
export function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

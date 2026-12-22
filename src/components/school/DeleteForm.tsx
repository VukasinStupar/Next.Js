"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { DeleteAction } from "@/lib/form-state";
import "./delete-form.css";

type DeleteFormProps = { name: string; action: DeleteAction };

/** Client komponenta zbog confirm() i prikaza greške koju vrati server. */
export function DeleteForm({ name, action }: DeleteFormProps) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!confirm(`Obrisati: ${name}?`)) event.preventDefault();
      }}
    >
      <SubmitButton variant="danger">Obriši</SubmitButton>
      {state.error && (
        <p className="delete-form__error" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}

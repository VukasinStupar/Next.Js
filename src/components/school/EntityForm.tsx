"use client";

import { useActionState, type ReactNode } from "react";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { FormAction, FormState } from "@/lib/form-state";
import { viewHref, type SchoolView } from "@/lib/school-views";
import "./entity-form.css";

type EntityFormProps = {
  view: SchoolView;
  isEditing: boolean;
  action: FormAction;
  initialValues: FormState["values"];
  /** Svaka forma crta svoja polja na osnovu trenutnog stanja. */
  children: (state: FormState) => ReactNode;
};

/** Zajednički deo sve četiri forme: stanje, dugmad i poruka. */
export function EntityForm({
  view,
  isEditing,
  action,
  initialValues,
  children,
}: EntityFormProps) {
  const [state, formAction] = useActionState(action, {
    values: initialValues,
    errors: {},
  });

  return (
    <form action={formAction} className="entity-form">
      {children(state)}
      <div className="entity-form__actions">
        <SubmitButton>{isEditing ? "Sačuvaj izmene" : "Dodaj"}</SubmitButton>
        {isEditing && <LinkButton href={viewHref(view)}>Otkaži</LinkButton>}
      </div>
      {state.errors.form && <InfoMessage>{state.errors.form}</InfoMessage>}
      {state.message && <InfoMessage>{state.message}</InfoMessage>}
    </form>
  );
}

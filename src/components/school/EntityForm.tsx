"use client";

import { useRouter } from "next/navigation";
import { useActionState, type ReactNode } from "react";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { FormAction, FormState } from "@/lib/form-state";
import "./entity-form.css";

type EntityFormProps = {
  /** Adresa spiska, npr. /students. */
  basePath: `/${string}`;
  isEditing: boolean;
  action: FormAction;
  initialValues: FormState["values"];
  /** Svaka forma crta svoja polja na osnovu trenutnog stanja. */
  children: (state: FormState) => ReactNode;
};

/** Zajednički deo sve četiri forme: stanje, dugmad i poruka. */
export function EntityForm(props: EntityFormProps) {
  // Next posle navigacije čuva staru stranicu sakrivenu, zajedno sa formom.
  // Novi key pri svakom novom otvaranju daje svežu formu, bez starih poruka.
  const { bfcacheId } = useRouter();
  return <EntityFormFields key={bfcacheId} {...props} />;
}

function EntityFormFields({
  basePath,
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
        {isEditing && <LinkButton href={basePath}>Otkaži</LinkButton>}
      </div>
      {state.errors.form && <InfoMessage>{state.errors.form}</InfoMessage>}
      {state.message && <InfoMessage>{state.message}</InfoMessage>}
    </form>
  );
}

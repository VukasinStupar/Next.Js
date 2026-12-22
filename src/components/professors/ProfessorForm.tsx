"use client";

import { EntityForm } from "@/components/school/EntityForm";
import { TextField } from "@/components/ui/TextField";
import { createProfessor, updateProfessor } from "@/server/controllers/professor-controller";
import type { Professor } from "@/server/models/professor-model";

type ProfessorFormProps = {
  professor?: Professor;
};

export function ProfessorForm({ professor }: ProfessorFormProps) {
  return (
    <EntityForm
      view="professors"
      isEditing={Boolean(professor)}
      action={professor ? updateProfessor.bind(null, professor.id) : createProfessor}
      initialValues={{
        firstName: professor?.firstName ?? "",
        lastName: professor?.lastName ?? "",
        email: professor?.email ?? "",
      }}
    >
      {({ values, errors }) => (
        <>
          <TextField
            label="Ime"
            name="firstName"
            required
            maxLength={50}
            defaultValue={values.firstName}
            error={errors.firstName}
          />
          <TextField
            label="Prezime"
            name="lastName"
            required
            maxLength={50}
            defaultValue={values.lastName}
            error={errors.lastName}
          />
          <TextField
            label="Email"
            name="email"
            required
            type="email"
            maxLength={100}
            defaultValue={values.email}
            error={errors.email}
          />
        </>
      )}
    </EntityForm>
  );
}

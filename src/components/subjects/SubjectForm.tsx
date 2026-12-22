"use client";

import { EntityForm } from "@/components/school/EntityForm";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";
import { createSubject, updateSubject } from "@/server/controllers/subject-controller";
import type { Subject } from "@/server/models/subject-model";

type SubjectFormProps = {
  subject?: Subject;
  professorOptions: SelectOption[];
};

export function SubjectForm({ subject, professorOptions }: SubjectFormProps) {
  return (
    <EntityForm
      view="subjects"
      isEditing={Boolean(subject)}
      action={subject ? updateSubject.bind(null, subject.id) : createSubject}
      initialValues={{
        name: subject?.name ?? "",
        credits: subject?.credits ?? "",
        professorId: subject?.professorId ?? "",
      }}
    >
      {({ values, errors }) => (
        <>
          <TextField
            label="Naziv"
            name="name"
            required
            maxLength={100}
            defaultValue={values.name}
            error={errors.name}
          />
          <TextField
            label="ESPB"
            name="credits"
            required
            type="number"
            min={1}
            max={30}
            defaultValue={values.credits}
            error={errors.credits}
          />
          <SelectField
            label="Profesor"
            name="professorId"
            required
            options={professorOptions}
            defaultValue={values.professorId}
            error={errors.professorId}
          />
        </>
      )}
    </EntityForm>
  );
}

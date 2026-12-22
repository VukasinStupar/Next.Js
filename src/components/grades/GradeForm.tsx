"use client";

import { EntityForm } from "@/components/school/EntityForm";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";
import { createGrade, updateGrade } from "@/server/controllers/grade-controller";
import type { Grade } from "@/server/models/grade-model";

type GradeFormProps = {
  grade?: Grade;
  studentOptions: SelectOption[];
  subjectOptions: SelectOption[];
};

export function GradeForm({ grade, studentOptions, subjectOptions }: GradeFormProps) {
  return (
    <EntityForm
      view="grades"
      isEditing={Boolean(grade)}
      action={grade ? updateGrade.bind(null, grade.id) : createGrade}
      initialValues={{
        studentId: grade?.studentId ?? "",
        subjectId: grade?.subjectId ?? "",
        value: grade?.value ?? "",
      }}
    >
      {({ values, errors }) => (
        <>
          <SelectField
            label="Student"
            name="studentId"
            required
            options={studentOptions}
            defaultValue={values.studentId}
            error={errors.studentId}
          />
          <SelectField
            label="Predmet"
            name="subjectId"
            required
            options={subjectOptions}
            defaultValue={values.subjectId}
            error={errors.subjectId}
          />
          <TextField
            label="Ocena (5–10)"
            name="value"
            required
            type="number"
            min={5}
            max={10}
            defaultValue={values.value}
            error={errors.value}
          />
        </>
      )}
    </EntityForm>
  );
}

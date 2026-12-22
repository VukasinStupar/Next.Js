"use client";

import { EntityForm } from "@/components/school/EntityForm";
import { TextField } from "@/components/ui/TextField";
import { createStudent, updateStudent } from "@/server/controllers/student-controller";
import type { Student } from "@/server/models/student-model";

type StudentFormProps = {
  student?: Student;
};

export function StudentForm({ student }: StudentFormProps) {
  return (
    <EntityForm
      view="students"
      isEditing={Boolean(student)}
      action={student ? updateStudent.bind(null, student.id) : createStudent}
      initialValues={{
        firstName: student?.firstName ?? "",
        lastName: student?.lastName ?? "",
        indexNumber: student?.indexNumber ?? "",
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
            label="Broj indeksa"
            name="indexNumber"
            required
            placeholder="npr. 123/2026"
            maxLength={20}
            defaultValue={values.indexNumber}
            error={errors.indexNumber}
          />
        </>
      )}
    </EntityForm>
  );
}

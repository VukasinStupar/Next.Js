"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato akcija uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { deleteStudentRow, insertStudent, updateStudentRow } from "@/server/data/student-data";
import type { StudentInput } from "@/server/models/student-model";
import { validateStudent } from "@/server/validators/student-validator";

function readStudent(formData: FormData): StudentInput {
  return {
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    indexNumber: String(formData.get("indexNumber") ?? "").trim(),
  };
}

export async function createStudent(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const student = readStudent(formData);
  const errors = validateStudent(student);
  if (errors) return { values: student, errors };

  const result = await insertStudent(student);
  if (result === "duplicate") {
    return {
      values: student,
      errors: { indexNumber: "Student sa ovim brojem indeksa već postoji." },
    };
  }

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateStudent(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const student = readStudent(formData);
  const errors = validateStudent(student);
  if (errors) return { values: student, errors };

  const result = await updateStudentRow(id, student);
  if (result === "duplicate") {
    return {
      values: student,
      errors: { indexNumber: "Student sa ovim brojem indeksa već postoji." },
    };
  }
  if (result === "not-found") {
    return {
      values: student,
      errors: { form: "Ovaj zapis više ne postoji." },
    };
  }

  redirect("/students");
}

export async function deleteStudent(id: number): Promise<DeleteState> {
  const result = await deleteStudentRow(id);
  if (result === "broken-reference") {
    return { error: "Student ima upisane ocene. Prvo obriši njegove ocene." };
  }

  refresh();
  return {};
}

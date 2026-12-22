"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato servis uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { toStudentDto } from "@/server/dto/student-dto";
import { addStudent, changeStudent, removeStudent } from "@/server/services/student-service";

export async function createStudent(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const student = toStudentDto(formData);
  const errors = await addStudent(student);
  if (errors) return { values: student, errors };

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateStudent(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const student = toStudentDto(formData);
  const errors = await changeStudent(id, student);
  if (errors) return { values: student, errors };

  redirect("/?view=students");
}

export async function deleteStudent(id: number): Promise<DeleteState> {
  const error = await removeStudent(id);
  if (error) return { error };

  refresh();
  return {};
}

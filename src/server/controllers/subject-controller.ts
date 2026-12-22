"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato servis uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { toSubjectDto } from "@/server/dto/subject-dto";
import { addSubject, changeSubject, removeSubject } from "@/server/services/subject-service";

export async function createSubject(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const subject = toSubjectDto(formData);
  const errors = await addSubject(subject);
  if (errors) return { values: subject, errors };

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateSubject(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const subject = toSubjectDto(formData);
  const errors = await changeSubject(id, subject);
  if (errors) return { values: subject, errors };

  redirect("/?view=subjects");
}

export async function deleteSubject(id: number): Promise<DeleteState> {
  const error = await removeSubject(id);
  if (error) return { error };

  refresh();
  return {};
}

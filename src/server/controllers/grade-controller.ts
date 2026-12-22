"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato servis uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { toGradeDto } from "@/server/dto/grade-dto";
import { addGrade, changeGrade, removeGrade } from "@/server/services/grade-service";

export async function createGrade(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const grade = toGradeDto(formData);
  const errors = await addGrade(grade);
  if (errors) return { values: grade, errors };

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateGrade(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const grade = toGradeDto(formData);
  const errors = await changeGrade(id, grade);
  if (errors) return { values: grade, errors };

  redirect("/?view=grades");
}

export async function deleteGrade(id: number): Promise<DeleteState> {
  await removeGrade(id);
  refresh();
  return {};
}

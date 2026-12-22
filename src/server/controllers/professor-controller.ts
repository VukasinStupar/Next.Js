"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato servis uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { toProfessorDto } from "@/server/dto/professor-dto";
import { addProfessor, changeProfessor, removeProfessor } from "@/server/services/professor-service";

export async function createProfessor(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const professor = toProfessorDto(formData);
  const errors = await addProfessor(professor);
  if (errors) return { values: professor, errors };

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateProfessor(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const professor = toProfessorDto(formData);
  const errors = await changeProfessor(id, professor);
  if (errors) return { values: professor, errors };

  redirect("/?view=professors");
}

export async function deleteProfessor(id: number): Promise<DeleteState> {
  const error = await removeProfessor(id);
  if (error) return { error };

  refresh();
  return {};
}

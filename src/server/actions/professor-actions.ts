"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato akcija uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { deleteProfessorRow, insertProfessor, updateProfessorRow } from "@/server/data/professor-data";
import type { ProfessorInput } from "@/server/models/professor-model";
import { validateProfessor } from "@/server/validators/professor-validator";

function readProfessor(formData: FormData): ProfessorInput {
  return {
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  };
}

export async function createProfessor(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const professor = readProfessor(formData);
  const errors = validateProfessor(professor);
  if (errors) return { values: professor, errors };

  const result = await insertProfessor(professor);
  if (result === "duplicate") {
    return {
      values: professor,
      errors: { email: "Profesor sa ovim emailom već postoji." },
    };
  }

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateProfessor(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const professor = readProfessor(formData);
  const errors = validateProfessor(professor);
  if (errors) return { values: professor, errors };

  const result = await updateProfessorRow(id, professor);
  if (result === "duplicate") {
    return {
      values: professor,
      errors: { email: "Profesor sa ovim emailom već postoji." },
    };
  }
  if (result === "not-found") {
    return {
      values: professor,
      errors: { form: "Ovaj zapis više ne postoji." },
    };
  }

  redirect("/professors");
}

export async function deleteProfessor(id: number): Promise<DeleteState> {
  const result = await deleteProfessorRow(id);
  if (result === "broken-reference") {
    return { error: "Profesor predaje bar jedan predmet. Prvo obriši ili promeni predmet." };
  }

  refresh();
  return {};
}

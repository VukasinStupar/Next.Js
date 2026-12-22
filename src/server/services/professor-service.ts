import "server-only";
import type { FormErrors } from "@/lib/form-state";
import type { ProfessorDto } from "@/server/dto/professor-dto";
import type { Professor } from "@/server/models/professor-model";
import {
  deleteProfessorById,
  findAllProfessors,
  insertProfessor,
  updateProfessorById,
} from "@/server/repositories/professor-repository";
import { validateProfessor } from "@/server/validators/professor-validator";

export function getProfessors(): Promise<Professor[]> {
  return findAllProfessors();
}

export async function addProfessor(professor: ProfessorDto): Promise<FormErrors | null> {
  const errors = validateProfessor(professor);
  if (errors) return errors;

  const result = await insertProfessor(professor);
  if (result === "duplicate") {
    return { email: "Profesor sa ovim emailom već postoji." };
  }
  return null;
}

export async function changeProfessor(id: number, professor: ProfessorDto): Promise<FormErrors | null> {
  const errors = validateProfessor(professor);
  if (errors) return errors;

  const result = await updateProfessorById(id, professor);
  if (result === "duplicate") {
    return { email: "Profesor sa ovim emailom već postoji." };
  }
  if (result === "not-found") {
    return { form: "Ovaj zapis više ne postoji." };
  }
  return null;
}

/** Vraća poruku o grešci, ili null ako je sve u redu. */
export async function removeProfessor(id: number): Promise<string | null> {
  const result = await deleteProfessorById(id);
  if (result === "broken-reference") {
    return "Profesor predaje bar jedan predmet. Prvo obriši ili promeni predmet.";
  }
  return null;
}

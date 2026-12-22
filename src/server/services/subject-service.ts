import "server-only";
import type { FormErrors } from "@/lib/form-state";
import type { SubjectDto } from "@/server/dto/subject-dto";
import type { SubjectRow } from "@/server/models/subject-model";
import {
  deleteSubjectById,
  findAllSubjects,
  insertSubject,
  updateSubjectById,
} from "@/server/repositories/subject-repository";
import { validateSubject } from "@/server/validators/subject-validator";

export function getSubjects(): Promise<SubjectRow[]> {
  return findAllSubjects();
}

export async function addSubject(subject: SubjectDto): Promise<FormErrors | null> {
  const errors = validateSubject(subject);
  if (errors) return errors;

  const result = await insertSubject(subject);
  if (result === "duplicate") {
    return { name: "Predmet sa ovim nazivom već postoji." };
  }
  if (result === "broken-reference") {
    return { professorId: "Izabrani profesor više ne postoji." };
  }
  return null;
}

export async function changeSubject(id: number, subject: SubjectDto): Promise<FormErrors | null> {
  const errors = validateSubject(subject);
  if (errors) return errors;

  const result = await updateSubjectById(id, subject);
  if (result === "duplicate") {
    return { name: "Predmet sa ovim nazivom već postoji." };
  }
  if (result === "broken-reference") {
    return { professorId: "Izabrani profesor više ne postoji." };
  }
  if (result === "not-found") {
    return { form: "Ovaj zapis više ne postoji." };
  }
  return null;
}

/** Vraća poruku o grešci, ili null ako je sve u redu. */
export async function removeSubject(id: number): Promise<string | null> {
  const result = await deleteSubjectById(id);
  if (result === "broken-reference") {
    return "Predmet ima upisane ocene. Prvo obriši te ocene.";
  }
  return null;
}

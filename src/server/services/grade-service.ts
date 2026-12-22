import "server-only";
import type { FormErrors } from "@/lib/form-state";
import type { GradeDto } from "@/server/dto/grade-dto";
import type { GradeRow } from "@/server/models/grade-model";
import {
  deleteGradeById,
  findAllGrades,
  insertGrade,
  updateGradeById,
} from "@/server/repositories/grade-repository";
import { validateGrade } from "@/server/validators/grade-validator";

export function getGrades(): Promise<GradeRow[]> {
  return findAllGrades();
}

export async function addGrade(grade: GradeDto): Promise<FormErrors | null> {
  const errors = validateGrade(grade);
  if (errors) return errors;

  const result = await insertGrade(grade);
  if (result === "duplicate") {
    return { subjectId: "Student već ima ocenu iz ovog predmeta. Izmeni postojeću." };
  }
  if (result === "broken-reference") {
    return { form: "Izabrani student ili predmet više ne postoji." };
  }
  return null;
}

export async function changeGrade(id: number, grade: GradeDto): Promise<FormErrors | null> {
  const errors = validateGrade(grade);
  if (errors) return errors;

  const result = await updateGradeById(id, grade);
  if (result === "duplicate") {
    return { subjectId: "Student već ima ocenu iz ovog predmeta. Izmeni postojeću." };
  }
  if (result === "broken-reference") {
    return { form: "Izabrani student ili predmet više ne postoji." };
  }
  if (result === "not-found") {
    return { form: "Ovaj zapis više ne postoji." };
  }
  return null;
}

export async function removeGrade(id: number): Promise<void> {
  await deleteGradeById(id);
}

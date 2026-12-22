import type { FormErrors } from "@/lib/form-state";
import type { GradeInput } from "@/server/models/grade-model";

/** Vraća greške po poljima, ili null ako je sve u redu. */
export function validateGrade(grade: GradeInput): FormErrors | null {
  const errors: FormErrors = {};

  if (!Number.isInteger(grade.studentId) || grade.studentId <= 0) {
    errors.studentId = "Izaberi studenta.";
  }
  if (!Number.isInteger(grade.subjectId) || grade.subjectId <= 0) {
    errors.subjectId = "Izaberi predmet.";
  }
  if (!Number.isInteger(grade.value) || grade.value < 5 || grade.value > 10) {
    errors.value = "Ocena mora biti ceo broj od 5 do 10.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

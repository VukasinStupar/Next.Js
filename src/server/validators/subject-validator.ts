import type { FormErrors } from "@/lib/form-state";
import type { SubjectInput } from "@/server/models/subject-model";

/** Vraća greške po poljima, ili null ako je sve u redu. */
export function validateSubject(subject: SubjectInput): FormErrors | null {
  const errors: FormErrors = {};

  if (subject.name.length < 2 || subject.name.length > 100) {
    errors.name = "Naziv mora imati od 2 do 100 znakova.";
  }
  if (!Number.isInteger(subject.credits) || subject.credits < 1 || subject.credits > 30) {
    errors.credits = "ESPB mora biti ceo broj od 1 do 30.";
  }
  if (!Number.isInteger(subject.professorId) || subject.professorId <= 0) {
    errors.professorId = "Izaberi profesora.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

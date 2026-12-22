import type { FormErrors } from "@/lib/form-state";
import type { ProfessorInput } from "@/server/models/professor-model";

/** Vraća greške po poljima, ili null ako je sve u redu. */
export function validateProfessor(professor: ProfessorInput): FormErrors | null {
  const errors: FormErrors = {};

  if (professor.firstName.length < 2 || professor.firstName.length > 50) {
    errors.firstName = "Ime mora imati od 2 do 50 znakova.";
  }
  if (professor.lastName.length < 2 || professor.lastName.length > 50) {
    errors.lastName = "Prezime mora imati od 2 do 50 znakova.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(professor.email) || professor.email.length > 100) {
    errors.email = "Unesi ispravan email.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

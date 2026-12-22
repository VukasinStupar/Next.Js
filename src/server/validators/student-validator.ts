import type { FormErrors } from "@/lib/form-state";
import type { StudentInput } from "@/server/models/student-model";

/** Vraća greške po poljima, ili null ako je sve u redu. */
export function validateStudent(student: StudentInput): FormErrors | null {
  const errors: FormErrors = {};

  if (student.firstName.length < 2 || student.firstName.length > 50) {
    errors.firstName = "Ime mora imati od 2 do 50 znakova.";
  }
  if (student.lastName.length < 2 || student.lastName.length > 50) {
    errors.lastName = "Prezime mora imati od 2 do 50 znakova.";
  }
  if (student.indexNumber.length < 3 || student.indexNumber.length > 20) {
    errors.indexNumber = "Broj indeksa mora imati od 3 do 20 znakova.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

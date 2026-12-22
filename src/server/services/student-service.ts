import "server-only";
import type { FormErrors } from "@/lib/form-state";
import type { StudentDto } from "@/server/dto/student-dto";
import type { Student } from "@/server/models/student-model";
import {
  deleteStudentById,
  findAllStudents,
  insertStudent,
  updateStudentById,
} from "@/server/repositories/student-repository";
import { validateStudent } from "@/server/validators/student-validator";

export function getStudents(): Promise<Student[]> {
  return findAllStudents();
}

export async function addStudent(student: StudentDto): Promise<FormErrors | null> {
  const errors = validateStudent(student);
  if (errors) return errors;

  const result = await insertStudent(student);
  if (result === "duplicate") {
    return { indexNumber: "Student sa ovim brojem indeksa već postoji." };
  }
  return null;
}

export async function changeStudent(id: number, student: StudentDto): Promise<FormErrors | null> {
  const errors = validateStudent(student);
  if (errors) return errors;

  const result = await updateStudentById(id, student);
  if (result === "duplicate") {
    return { indexNumber: "Student sa ovim brojem indeksa već postoji." };
  }
  if (result === "not-found") {
    return { form: "Ovaj zapis više ne postoji." };
  }
  return null;
}

/** Vraća poruku o grešci, ili null ako je sve u redu. */
export async function removeStudent(id: number): Promise<string | null> {
  const result = await deleteStudentById(id);
  if (result === "broken-reference") {
    return "Student ima upisane ocene. Prvo obriši njegove ocene.";
  }
  return null;
}

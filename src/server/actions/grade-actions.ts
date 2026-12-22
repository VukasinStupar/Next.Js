"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato akcija uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { deleteGradeRow, insertGrade, updateGradeRow } from "@/server/data/grade-data";
import type { GradeInput } from "@/server/models/grade-model";
import { validateGrade } from "@/server/validators/grade-validator";

function readGrade(formData: FormData): GradeInput {
  return {
    studentId: Number(formData.get("studentId")),
    subjectId: Number(formData.get("subjectId")),
    value: Number(formData.get("value")),
  };
}

export async function createGrade(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const grade = readGrade(formData);
  const errors = validateGrade(grade);
  if (errors) return { values: grade, errors };

  const result = await insertGrade(grade);
  if (result === "duplicate") {
    return {
      values: grade,
      errors: { subjectId: "Student već ima ocenu iz ovog predmeta. Izmeni postojeću." },
    };
  }
  if (result === "broken-reference") {
    return {
      values: grade,
      errors: { form: "Izabrani student ili predmet više ne postoji." },
    };
  }

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateGrade(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const grade = readGrade(formData);
  const errors = validateGrade(grade);
  if (errors) return { values: grade, errors };

  const result = await updateGradeRow(id, grade);
  if (result === "duplicate") {
    return {
      values: grade,
      errors: { subjectId: "Student već ima ocenu iz ovog predmeta. Izmeni postojeću." },
    };
  }
  if (result === "broken-reference") {
    return {
      values: grade,
      errors: { form: "Izabrani student ili predmet više ne postoji." },
    };
  }
  if (result === "not-found") {
    return {
      values: grade,
      errors: { form: "Ovaj zapis više ne postoji." },
    };
  }

  redirect("/grades");
}

export async function deleteGrade(id: number): Promise<DeleteState> {
  await deleteGradeRow(id);
  refresh();
  return {};
}

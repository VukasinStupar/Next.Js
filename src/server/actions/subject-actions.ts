"use server";

// Svaki export iz ovog fajla je POST endpoint koji može da pozove bilo ko,
// zato akcija uvek proverava podatke, bez obzira na proveru u formi.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState, FormState } from "@/lib/form-state";
import { deleteSubjectRow, insertSubject, updateSubjectRow } from "@/server/data/subject-data";
import type { SubjectInput } from "@/server/models/subject-model";
import { validateSubject } from "@/server/validators/subject-validator";

function readSubject(formData: FormData): SubjectInput {
  return {
    name: String(formData.get("name") ?? "").trim(),
    credits: Number(formData.get("credits")),
    professorId: Number(formData.get("professorId")),
  };
}

export async function createSubject(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const subject = readSubject(formData);
  const errors = validateSubject(subject);
  if (errors) return { values: subject, errors };

  const result = await insertSubject(subject);
  if (result === "duplicate") {
    return {
      values: subject,
      errors: { name: "Predmet sa ovim nazivom već postoji." },
    };
  }
  if (result === "broken-reference") {
    return {
      values: subject,
      errors: { professorId: "Izabrani profesor više ne postoji." },
    };
  }

  refresh(); // ponovo renderuj stranicu na serveru, sa svežim podacima
  return { values: {}, errors: {}, message: "Uspešno dodato." };
}

export async function updateSubject(
  id: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const subject = readSubject(formData);
  const errors = validateSubject(subject);
  if (errors) return { values: subject, errors };

  const result = await updateSubjectRow(id, subject);
  if (result === "duplicate") {
    return {
      values: subject,
      errors: { name: "Predmet sa ovim nazivom već postoji." },
    };
  }
  if (result === "broken-reference") {
    return {
      values: subject,
      errors: { professorId: "Izabrani profesor više ne postoji." },
    };
  }
  if (result === "not-found") {
    return {
      values: subject,
      errors: { form: "Ovaj zapis više ne postoji." },
    };
  }

  redirect("/subjects");
}

export async function deleteSubject(id: number): Promise<DeleteState> {
  const result = await deleteSubjectRow(id);
  if (result === "broken-reference") {
    return { error: "Predmet ima upisane ocene. Prvo obriši te ocene." };
  }

  refresh();
  return {};
}

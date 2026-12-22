import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { Subject, SubjectRow, SubjectInput } from "@/server/models/subject-model";

export function getSubjects(): Promise<SubjectRow[]> {
  return selectRows<SubjectRow>(`
    SELECT subjects.id, subjects.name, subjects.credits,
           subjects.professor_id AS "professorId",
           professors.first_name || ' ' || professors.last_name AS "professorName"
    FROM subjects
    JOIN professors ON professors.id = subjects.professor_id
    ORDER BY subjects.name
  `);
}

/** Vraća null ako zapis ne postoji. */
export async function getSubjectById(id: number): Promise<Subject | null> {
  const rows = await selectRows<Subject>(
    `
      SELECT id, name, credits, professor_id AS "professorId"
      FROM subjects
      WHERE id = $1
    `,
    [id],
  );
  return rows[0] ?? null;
}

export function insertSubject(input: SubjectInput): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO subjects (name, credits, professor_id) VALUES ($1, $2, $3)",
    [input.name, input.credits, input.professorId],
  );
}

export function updateSubjectRow(id: number, input: SubjectInput): Promise<WriteResult> {
  return executeWrite(
    "UPDATE subjects SET name = $1, credits = $2, professor_id = $3 WHERE id = $4",
    [input.name, input.credits, input.professorId, id],
  );
}

export function deleteSubjectRow(id: number): Promise<WriteResult> {
  return executeWrite(
    "DELETE FROM subjects WHERE id = $1",
    [id],
  );
}

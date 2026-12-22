import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { Professor, ProfessorInput } from "@/server/models/professor-model";

export function getProfessors(): Promise<Professor[]> {
  return selectRows<Professor>(`
    SELECT id, first_name AS "firstName", last_name AS "lastName", email
    FROM professors
    ORDER BY last_name, first_name
  `);
}

/** Vraća null ako zapis ne postoji. */
export async function getProfessorById(id: number): Promise<Professor | null> {
  const rows = await selectRows<Professor>(
    `
      SELECT id, first_name AS "firstName", last_name AS "lastName", email
      FROM professors
      WHERE id = $1
    `,
    [id],
  );
  return rows[0] ?? null;
}

export function insertProfessor(input: ProfessorInput): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO professors (first_name, last_name, email) VALUES ($1, $2, $3)",
    [input.firstName, input.lastName, input.email],
  );
}

export function updateProfessorRow(id: number, input: ProfessorInput): Promise<WriteResult> {
  return executeWrite(
    "UPDATE professors SET first_name = $1, last_name = $2, email = $3 WHERE id = $4",
    [input.firstName, input.lastName, input.email, id],
  );
}

export function deleteProfessorRow(id: number): Promise<WriteResult> {
  return executeWrite(
    "DELETE FROM professors WHERE id = $1",
    [id],
  );
}

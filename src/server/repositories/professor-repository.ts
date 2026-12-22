import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { ProfessorDto } from "@/server/dto/professor-dto";
import type { Professor } from "@/server/models/professor-model";

export function findAllProfessors(): Promise<Professor[]> {
  return selectRows<Professor>(`
    SELECT id, first_name AS "firstName", last_name AS "lastName", email
    FROM professors
    ORDER BY last_name, first_name
  `);
}

export function insertProfessor(professor: ProfessorDto): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO professors (first_name, last_name, email) VALUES ($1, $2, $3)",
    [professor.firstName, professor.lastName, professor.email],
  );
}

export function updateProfessorById(id: number, professor: ProfessorDto): Promise<WriteResult> {
  return executeWrite(
    "UPDATE professors SET first_name = $1, last_name = $2, email = $3 WHERE id = $4",
    [professor.firstName, professor.lastName, professor.email, id],
  );
}

export function deleteProfessorById(id: number): Promise<WriteResult> {
  return executeWrite("DELETE FROM professors WHERE id = $1", [id]);
}

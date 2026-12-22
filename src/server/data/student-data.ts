import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { Student, StudentInput } from "@/server/models/student-model";

export function getStudents(): Promise<Student[]> {
  return selectRows<Student>(`
    SELECT id, first_name AS "firstName", last_name AS "lastName", index_number AS "indexNumber"
    FROM students
    ORDER BY last_name, first_name
  `);
}

/** Vraća null ako zapis ne postoji. */
export async function getStudentById(id: number): Promise<Student | null> {
  const rows = await selectRows<Student>(
    `
      SELECT id, first_name AS "firstName", last_name AS "lastName", index_number AS "indexNumber"
      FROM students
      WHERE id = $1
    `,
    [id],
  );
  return rows[0] ?? null;
}

export function insertStudent(input: StudentInput): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO students (first_name, last_name, index_number) VALUES ($1, $2, $3)",
    [input.firstName, input.lastName, input.indexNumber],
  );
}

export function updateStudentRow(id: number, input: StudentInput): Promise<WriteResult> {
  return executeWrite(
    "UPDATE students SET first_name = $1, last_name = $2, index_number = $3 WHERE id = $4",
    [input.firstName, input.lastName, input.indexNumber, id],
  );
}

export function deleteStudentRow(id: number): Promise<WriteResult> {
  return executeWrite(
    "DELETE FROM students WHERE id = $1",
    [id],
  );
}

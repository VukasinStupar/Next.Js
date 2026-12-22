import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { Grade, GradeRow, GradeInput } from "@/server/models/grade-model";

export function getGrades(): Promise<GradeRow[]> {
  return selectRows<GradeRow>(`
    SELECT grades.id, grades.value,
           grades.student_id AS "studentId",
           grades.subject_id AS "subjectId",
           students.first_name || ' ' || students.last_name || ' (' || students.index_number || ')' AS "studentName",
           subjects.name AS "subjectName"
    FROM grades
    JOIN students ON students.id = grades.student_id
    JOIN subjects ON subjects.id = grades.subject_id
    ORDER BY students.last_name, students.first_name, subjects.name
  `);
}

/** Vraća null ako zapis ne postoji. */
export async function getGradeById(id: number): Promise<Grade | null> {
  const rows = await selectRows<Grade>(
    `
      SELECT id, student_id AS "studentId", subject_id AS "subjectId", value
      FROM grades
      WHERE id = $1
    `,
    [id],
  );
  return rows[0] ?? null;
}

export function insertGrade(input: GradeInput): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO grades (student_id, subject_id, value) VALUES ($1, $2, $3)",
    [input.studentId, input.subjectId, input.value],
  );
}

export function updateGradeRow(id: number, input: GradeInput): Promise<WriteResult> {
  return executeWrite(
    "UPDATE grades SET student_id = $1, subject_id = $2, value = $3 WHERE id = $4",
    [input.studentId, input.subjectId, input.value, id],
  );
}

export function deleteGradeRow(id: number): Promise<WriteResult> {
  return executeWrite(
    "DELETE FROM grades WHERE id = $1",
    [id],
  );
}

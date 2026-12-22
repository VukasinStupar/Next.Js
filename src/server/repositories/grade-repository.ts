import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { GradeDto } from "@/server/dto/grade-dto";
import type { GradeRow } from "@/server/models/grade-model";

export function findAllGrades(): Promise<GradeRow[]> {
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

export function insertGrade(grade: GradeDto): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO grades (student_id, subject_id, value) VALUES ($1, $2, $3)",
    [grade.studentId, grade.subjectId, grade.value],
  );
}

export function updateGradeById(id: number, grade: GradeDto): Promise<WriteResult> {
  return executeWrite(
    "UPDATE grades SET student_id = $1, subject_id = $2, value = $3 WHERE id = $4",
    [grade.studentId, grade.subjectId, grade.value, id],
  );
}

export function deleteGradeById(id: number): Promise<WriteResult> {
  return executeWrite("DELETE FROM grades WHERE id = $1", [id]);
}

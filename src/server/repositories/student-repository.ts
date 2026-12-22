import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { StudentDto } from "@/server/dto/student-dto";
import type { Student } from "@/server/models/student-model";

export function findAllStudents(): Promise<Student[]> {
  return selectRows<Student>(`
    SELECT id, first_name AS "firstName", last_name AS "lastName", index_number AS "indexNumber"
    FROM students
    ORDER BY last_name, first_name
  `);
}

export function insertStudent(student: StudentDto): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO students (first_name, last_name, index_number) VALUES ($1, $2, $3)",
    [student.firstName, student.lastName, student.indexNumber],
  );
}

export function updateStudentById(id: number, student: StudentDto): Promise<WriteResult> {
  return executeWrite(
    "UPDATE students SET first_name = $1, last_name = $2, index_number = $3 WHERE id = $4",
    [student.firstName, student.lastName, student.indexNumber, id],
  );
}

export function deleteStudentById(id: number): Promise<WriteResult> {
  return executeWrite("DELETE FROM students WHERE id = $1", [id]);
}

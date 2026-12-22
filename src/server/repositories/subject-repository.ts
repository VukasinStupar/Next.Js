import "server-only";
import {
  executeWrite,
  selectRows,
  type WriteResult,
} from "@/server/database/connection-pool";
import type { SubjectDto } from "@/server/dto/subject-dto";
import type { SubjectRow } from "@/server/models/subject-model";

export function findAllSubjects(): Promise<SubjectRow[]> {
  return selectRows<SubjectRow>(`
    SELECT subjects.id, subjects.name, subjects.credits,
           subjects.professor_id AS "professorId",
           professors.first_name || ' ' || professors.last_name AS "professorName"
    FROM subjects
    JOIN professors ON professors.id = subjects.professor_id
    ORDER BY subjects.name
  `);
}

export function insertSubject(subject: SubjectDto): Promise<WriteResult> {
  return executeWrite(
    "INSERT INTO subjects (name, credits, professor_id) VALUES ($1, $2, $3)",
    [subject.name, subject.credits, subject.professorId],
  );
}

export function updateSubjectById(id: number, subject: SubjectDto): Promise<WriteResult> {
  return executeWrite(
    "UPDATE subjects SET name = $1, credits = $2, professor_id = $3 WHERE id = $4",
    [subject.name, subject.credits, subject.professorId, id],
  );
}

export function deleteSubjectById(id: number): Promise<WriteResult> {
  return executeWrite("DELETE FROM subjects WHERE id = $1", [id]);
}

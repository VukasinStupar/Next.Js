import { InfoMessage } from "@/components/ui/InfoMessage";
import type { Grade } from "@/server/models/grade-model";
import { getStudents } from "@/server/data/student-data";
import { getSubjects } from "@/server/data/subject-data";
import { GradeForm } from "./GradeForm";

/** Učitava ponuđene stavke za padajuće liste, pa prikazuje formu. */
export async function GradeEditor({ grade }: { grade?: Grade }) {
  const [students, subjects] = await Promise.all([getStudents(), getSubjects()]);
  if (students.length === 0 || subjects.length === 0) {
    return <InfoMessage>Prvo dodaj bar jednog studenta i jedan predmet.</InfoMessage>;
  }

  return (
    <GradeForm
      grade={grade}
      studentOptions={students.map((student) => ({
        value: String(student.id),
        label: `${student.firstName} ${student.lastName} (${student.indexNumber})`,
      }))}
      subjectOptions={subjects.map((subject) => ({
        value: String(subject.id),
        label: subject.name,
      }))}
    />
  );
}

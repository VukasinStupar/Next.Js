import { EntitySection } from "@/components/school/EntitySection";
import { EntityTable } from "@/components/school/EntityTable";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { deleteGrade } from "@/server/controllers/grade-controller";
import { getGrades } from "@/server/services/grade-service";
import { getStudents } from "@/server/services/student-service";
import { getSubjects } from "@/server/services/subject-service";
import { GradeForm } from "./GradeForm";

export async function GradeSection({ editId }: { editId?: number }) {
  const [grades, students, subjects] = await Promise.all([
    getGrades(),
    getStudents(),
    getSubjects(),
  ]);
  const editing = grades.find((grade) => grade.id === editId);

  const form =
    students.length === 0 || subjects.length === 0 ? (
      <InfoMessage>Prvo dodaj bar jednog studenta i jedan predmet.</InfoMessage>
    ) : (
      <GradeForm
        key={editing?.id ?? "new"}
        grade={editing}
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

  return (
    <EntitySection
      title="Ocene"
      isEditing={Boolean(editing)}
      isMissing={editId !== undefined && !editing}
      form={form}
      table={
        <EntityTable
          view="grades"
          columns={["Student", "Predmet", "Ocena"]}
          rows={grades.map(({ id, studentName, subjectName, value }) => ({
            id,
            name: `${studentName}, ${subjectName}: ${value}`,
            cells: [studentName, subjectName, value],
          }))}
          deleteAction={deleteGrade}
        />
      }
    />
  );
}

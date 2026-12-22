import { EntityTable } from "@/components/school/EntityTable";
import { deleteGrade } from "@/server/actions/grade-actions";
import { getGrades } from "@/server/data/grade-data";

export async function GradeTable() {
  const grades = await getGrades();

  return (
    <EntityTable
      basePath="/grades"
      columns={["Student", "Predmet", "Ocena"]}
      rows={grades.map(({ id, studentName, subjectName, value }) => ({
        id,
        name: `${studentName}, ${subjectName}: ${value}`,
        cells: [studentName, subjectName, value],
      }))}
      deleteAction={deleteGrade}
    />
  );
}

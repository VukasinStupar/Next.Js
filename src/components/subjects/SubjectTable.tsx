import { EntityTable } from "@/components/school/EntityTable";
import { deleteSubject } from "@/server/actions/subject-actions";
import { getSubjects } from "@/server/data/subject-data";

export async function SubjectTable() {
  const subjects = await getSubjects();

  return (
    <EntityTable
      basePath="/subjects"
      columns={["Naziv", "ESPB", "Profesor"]}
      rows={subjects.map(({ id, name, credits, professorName }) => ({
        id,
        name: name,
        cells: [name, credits, professorName],
      }))}
      deleteAction={deleteSubject}
    />
  );
}

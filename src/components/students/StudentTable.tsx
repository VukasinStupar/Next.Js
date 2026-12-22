import { EntityTable } from "@/components/school/EntityTable";
import { deleteStudent } from "@/server/actions/student-actions";
import { getStudents } from "@/server/data/student-data";

export async function StudentTable() {
  const students = await getStudents();

  return (
    <EntityTable
      basePath="/students"
      columns={["Ime i prezime", "Indeks"]}
      rows={students.map(({ id, firstName, lastName, indexNumber }) => ({
        id,
        name: `${firstName} ${lastName}`,
        cells: [`${firstName} ${lastName}`, indexNumber],
      }))}
      deleteAction={deleteStudent}
    />
  );
}

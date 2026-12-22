import { EntitySection } from "@/components/school/EntitySection";
import { EntityTable } from "@/components/school/EntityTable";
import { getStudents } from "@/server/services/student-service";
import { deleteStudent } from "@/server/controllers/student-controller";
import { StudentForm } from "./StudentForm";

export async function StudentSection({ editId }: { editId?: number }) {
  const students = await getStudents();
  const editing = students.find((student) => student.id === editId);

  return (
    <EntitySection
      title="Studenti"
      isEditing={Boolean(editing)}
      isMissing={editId !== undefined && !editing}
      form={<StudentForm key={editing?.id ?? "new"} student={editing} />}
      table={
        <EntityTable
          view="students"
          columns={["Ime i prezime", "Indeks"]}
          rows={students.map(({ id, firstName, lastName, indexNumber }) => ({
            id,
            name: `${firstName} ${lastName}`,
            cells: [`${firstName} ${lastName}`, indexNumber],
          }))}
          deleteAction={deleteStudent}
        />
      }
    />
  );
}

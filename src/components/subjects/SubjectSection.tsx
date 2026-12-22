import { EntitySection } from "@/components/school/EntitySection";
import { EntityTable } from "@/components/school/EntityTable";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { getProfessors } from "@/server/services/professor-service";
import { getSubjects } from "@/server/services/subject-service";
import { deleteSubject } from "@/server/controllers/subject-controller";
import { SubjectForm } from "./SubjectForm";

export async function SubjectSection({ editId }: { editId?: number }) {
  const [subjects, professors] = await Promise.all([getSubjects(), getProfessors()]);
  const editing = subjects.find((subject) => subject.id === editId);

  const form =
    professors.length === 0 ? (
      <InfoMessage>Prvo dodaj bar jednog profesora.</InfoMessage>
    ) : (
      <SubjectForm
        key={editing?.id ?? "new"}
        subject={editing}
        professorOptions={professors.map((professor) => ({
          value: String(professor.id),
          label: `${professor.firstName} ${professor.lastName}`,
        }))}
      />
    );

  return (
    <EntitySection
      title="Predmeti"
      isEditing={Boolean(editing)}
      isMissing={editId !== undefined && !editing}
      form={form}
      table={
        <EntityTable
          view="subjects"
          columns={["Naziv", "ESPB", "Profesor"]}
          rows={subjects.map(({ id, name, credits, professorName }) => ({
            id,
            name,
            cells: [name, credits, professorName],
          }))}
          deleteAction={deleteSubject}
        />
      }
    />
  );
}

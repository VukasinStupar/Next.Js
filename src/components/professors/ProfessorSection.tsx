import { EntitySection } from "@/components/school/EntitySection";
import { EntityTable } from "@/components/school/EntityTable";
import { deleteProfessor } from "@/server/controllers/professor-controller";
import { getProfessors } from "@/server/services/professor-service";
import { ProfessorForm } from "./ProfessorForm";

export async function ProfessorSection({ editId }: { editId?: number }) {
  const professors = await getProfessors();
  const editing = professors.find((professor) => professor.id === editId);

  return (
    <EntitySection
      title="Profesori"
      isEditing={Boolean(editing)}
      isMissing={editId !== undefined && !editing}
      // key: za drugi zapis React pravi novu formu umesto da zadrži staro stanje
      form={<ProfessorForm key={editing?.id ?? "new"} professor={editing} />}
      table={
        <EntityTable
          view="professors"
          columns={["Ime i prezime", "Email"]}
          rows={professors.map(({ id, firstName, lastName, email }) => ({
            id,
            name: `${firstName} ${lastName}`,
            cells: [`${firstName} ${lastName}`, email],
          }))}
          deleteAction={deleteProfessor}
        />
      }
    />
  );
}

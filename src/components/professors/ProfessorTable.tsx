import { EntityTable } from "@/components/school/EntityTable";
import { deleteProfessor } from "@/server/actions/professor-actions";
import { getProfessors } from "@/server/data/professor-data";

export async function ProfessorTable() {
  const professors = await getProfessors();

  return (
    <EntityTable
      basePath="/professors"
      columns={["Ime i prezime", "Email"]}
      rows={professors.map(({ id, firstName, lastName, email }) => ({
        id,
        name: `${firstName} ${lastName}`,
        cells: [`${firstName} ${lastName}`, email],
      }))}
      deleteAction={deleteProfessor}
    />
  );
}

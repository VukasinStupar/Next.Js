import { InfoMessage } from "@/components/ui/InfoMessage";
import type { Subject } from "@/server/models/subject-model";
import { getProfessors } from "@/server/data/professor-data";
import { SubjectForm } from "./SubjectForm";

/** Učitava ponuđene stavke za padajuće liste, pa prikazuje formu. */
export async function SubjectEditor({ subject }: { subject?: Subject }) {
  const professors = await getProfessors();
  if (professors.length === 0) {
    return <InfoMessage>Prvo dodaj bar jednog profesora.</InfoMessage>;
  }

  return (
    <SubjectForm
      subject={subject}
      professorOptions={professors.map((professor) => ({
        value: String(professor.id),
        label: `${professor.firstName} ${professor.lastName}`,
      }))}
    />
  );
}

import type { ReactNode } from "react";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";
import "./entity-section.css";

type EntitySectionProps = {
  title: string;
  isEditing: boolean;
  /** ID iz URL-a postoji, ali zapis sa tim ID-jem ne. */
  isMissing: boolean;
  form: ReactNode;
  table: ReactNode;
};

/** Raspored koji dele sve četiri sekcije: forma levo, tabela desno. */
export function EntitySection({
  title,
  isEditing,
  isMissing,
  form,
  table,
}: EntitySectionProps) {
  return (
    <div className="entity-section">
      <ContentCard title={isEditing ? "Izmena" : "Novi unos"}>
        {isMissing && <InfoMessage>Traženi zapis ne postoji.</InfoMessage>}
        {form}
      </ContentCard>
      <ContentCard title={title}>{table}</ContentCard>
    </div>
  );
}

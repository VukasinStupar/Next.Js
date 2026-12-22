import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfessorForm } from "@/components/professors/ProfessorForm";
import { ProfessorTable } from "@/components/professors/ProfessorTable";
import { ListLayout } from "@/components/school/ListLayout";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";

export const metadata: Metadata = { title: "Profesori" };

export default function ProfessorsPage() {
  return (
    <>
      <h1>Profesori</h1>
      <ListLayout>
        <ContentCard title="Novi profesor">
          <ProfessorForm />
        </ContentCard>
        <ContentCard title="Spisak">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <ProfessorTable />
          </Suspense>
        </ContentCard>
      </ListLayout>
    </>
  );
}

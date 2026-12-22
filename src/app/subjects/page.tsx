import type { Metadata } from "next";
import { Suspense } from "react";
import { SubjectEditor } from "@/components/subjects/SubjectEditor";
import { SubjectTable } from "@/components/subjects/SubjectTable";
import { ListLayout } from "@/components/school/ListLayout";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";

export const metadata: Metadata = { title: "Predmeti" };

export default function SubjectsPage() {
  return (
    <>
      <h1>Predmeti</h1>
      <ListLayout>
        <ContentCard title="Novi predmet">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <SubjectEditor />
          </Suspense>
        </ContentCard>
        <ContentCard title="Spisak">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <SubjectTable />
          </Suspense>
        </ContentCard>
      </ListLayout>
    </>
  );
}

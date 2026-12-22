import type { Metadata } from "next";
import { Suspense } from "react";
import { GradeEditor } from "@/components/grades/GradeEditor";
import { GradeTable } from "@/components/grades/GradeTable";
import { ListLayout } from "@/components/school/ListLayout";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";

export const metadata: Metadata = { title: "Ocene" };

export default function GradesPage() {
  return (
    <>
      <h1>Ocene</h1>
      <ListLayout>
        <ContentCard title="Nova ocena">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <GradeEditor />
          </Suspense>
        </ContentCard>
        <ContentCard title="Spisak">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <GradeTable />
          </Suspense>
        </ContentCard>
      </ListLayout>
    </>
  );
}

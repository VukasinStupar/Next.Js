import type { Metadata } from "next";
import { Suspense } from "react";
import { StudentForm } from "@/components/students/StudentForm";
import { StudentTable } from "@/components/students/StudentTable";
import { ListLayout } from "@/components/school/ListLayout";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";

export const metadata: Metadata = { title: "Studenti" };

export default function StudentsPage() {
  return (
    <>
      <h1>Studenti</h1>
      <ListLayout>
        <ContentCard title="Novi student">
          <StudentForm />
        </ContentCard>
        <ContentCard title="Spisak">
          <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
            <StudentTable />
          </Suspense>
        </ContentCard>
      </ListLayout>
    </>
  );
}

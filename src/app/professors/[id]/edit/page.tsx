import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProfessorForm } from "@/components/professors/ProfessorForm";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { parseId } from "@/lib/parse-id";
import { getProfessorById } from "@/server/data/professor-data";

export const metadata: Metadata = { title: "Izmena profesora" };

type EditProfessorProps = PageProps<"/professors/[id]/edit">;

export default function EditProfessorPage({ params }: EditProfessorProps) {
  return (
    <>
      <h1>Izmena profesora</h1>
      <ContentCard title="Podaci">
        <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
          <EditProfessorContent params={params} />
        </Suspense>
      </ContentCard>
    </>
  );
}

async function EditProfessorContent({ params }: Pick<EditProfessorProps, "params">) {
  const id = parseId((await params).id);
  const professor = id && (await getProfessorById(id));
  if (!professor) notFound();

  return <ProfessorForm professor={professor} />;
}

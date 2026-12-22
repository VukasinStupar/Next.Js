import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SubjectEditor } from "@/components/subjects/SubjectEditor";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { parseId } from "@/lib/parse-id";
import { getSubjectById } from "@/server/data/subject-data";

export const metadata: Metadata = { title: "Izmena predmeta" };

type EditSubjectProps = PageProps<"/subjects/[id]/edit">;

export default function EditSubjectPage({ params }: EditSubjectProps) {
  return (
    <>
      <h1>Izmena predmeta</h1>
      <ContentCard title="Podaci">
        <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
          <EditSubjectContent params={params} />
        </Suspense>
      </ContentCard>
    </>
  );
}

async function EditSubjectContent({ params }: Pick<EditSubjectProps, "params">) {
  const id = parseId((await params).id);
  const subject = id && (await getSubjectById(id));
  if (!subject) notFound();

  return <SubjectEditor subject={subject} />;
}

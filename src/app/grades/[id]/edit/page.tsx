import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GradeEditor } from "@/components/grades/GradeEditor";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { parseId } from "@/lib/parse-id";
import { getGradeById } from "@/server/data/grade-data";

export const metadata: Metadata = { title: "Izmena ocene" };

type EditGradeProps = PageProps<"/grades/[id]/edit">;

export default function EditGradePage({ params }: EditGradeProps) {
  return (
    <>
      <h1>Izmena ocene</h1>
      <ContentCard title="Podaci">
        <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
          <EditGradeContent params={params} />
        </Suspense>
      </ContentCard>
    </>
  );
}

async function EditGradeContent({ params }: Pick<EditGradeProps, "params">) {
  const id = parseId((await params).id);
  const grade = id && (await getGradeById(id));
  if (!grade) notFound();

  return <GradeEditor grade={grade} />;
}

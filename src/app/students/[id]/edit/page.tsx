import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StudentForm } from "@/components/students/StudentForm";
import { ContentCard } from "@/components/ui/ContentCard";
import { InfoMessage } from "@/components/ui/InfoMessage";
import { parseId } from "@/lib/parse-id";
import { getStudentById } from "@/server/data/student-data";

export const metadata: Metadata = { title: "Izmena studenta" };

type EditStudentProps = PageProps<"/students/[id]/edit">;

export default function EditStudentPage({ params }: EditStudentProps) {
  return (
    <>
      <h1>Izmena studenta</h1>
      <ContentCard title="Podaci">
        <Suspense fallback={<InfoMessage>Učitavanje…</InfoMessage>}>
          <EditStudentContent params={params} />
        </Suspense>
      </ContentCard>
    </>
  );
}

async function EditStudentContent({ params }: Pick<EditStudentProps, "params">) {
  const id = parseId((await params).id);
  const student = id && (await getStudentById(id));
  if (!student) notFound();

  return <StudentForm student={student} />;
}

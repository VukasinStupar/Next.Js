import { GradeSection } from "@/components/grades/GradeSection";
import { ProfessorSection } from "@/components/professors/ProfessorSection";
import { StudentSection } from "@/components/students/StudentSection";
import { SubjectSection } from "@/components/subjects/SubjectSection";
import { parseView } from "@/lib/school-views";
import { SchoolNav } from "./SchoolNav";

const SECTIONS = {
  professors: ProfessorSection,
  students: StudentSection,
  subjects: SubjectSection,
  grades: GradeSection,
};

type SchoolDashboardProps = Pick<PageProps<"/">, "searchParams">;

/** Čita ?view=...&edit=ID iz URL-a i bira koju sekciju da prikaže. */
export async function SchoolDashboard({ searchParams }: SchoolDashboardProps) {
  const { view, edit } = await searchParams;
  const activeView = parseView(view);
  const ActiveSection = SECTIONS[activeView];

  return (
    <>
      <SchoolNav active={activeView} />
      <ActiveSection editId={edit ? Number(edit) : undefined} />
    </>
  );
}

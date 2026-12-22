export const SCHOOL_VIEWS = [
  { id: "professors", label: "Profesori" },
  { id: "students", label: "Studenti" },
  { id: "subjects", label: "Predmeti" },
  { id: "grades", label: "Ocene" },
] as const;

export type SchoolView = (typeof SCHOOL_VIEWS)[number]["id"];

export function parseView(value: unknown): SchoolView {
  return SCHOOL_VIEWS.find((view) => view.id === value)?.id ?? "professors";
}

export function viewHref(view: SchoolView, editId?: number): string {
  return editId ? `/?view=${view}&edit=${editId}` : `/?view=${view}`;
}

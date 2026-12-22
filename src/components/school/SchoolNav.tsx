import Link from "next/link";
import { SCHOOL_VIEWS, viewHref, type SchoolView } from "@/lib/school-views";
import "./school-nav.css";

export function SchoolNav({ active }: { active?: SchoolView }) {
  return (
    <nav className="school-nav" aria-label="Sekcije">
      {SCHOOL_VIEWS.map((view) => (
        <Link
          key={view.id}
          href={viewHref(view.id)}
          className="school-nav__link"
          aria-current={view.id === active ? "page" : undefined}
        >
          {view.label}
        </Link>
      ))}
    </nav>
  );
}

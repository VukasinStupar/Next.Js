"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import "./school-nav.css";

const NAV_LINKS = [
  { segment: "professors", label: "Profesori" },
  { segment: "students", label: "Studenti" },
  { segment: "subjects", label: "Predmeti" },
  { segment: "grades", label: "Ocene" },
];

export function SchoolNav() {
  const activeSegment = useSelectedLayoutSegment();

  return (
    <nav className="school-nav" aria-label="Glavna navigacija">
      {NAV_LINKS.map(({ segment, label }) => (
        <Link
          key={segment}
          href={`/${segment}`}
          className="school-nav__link"
          aria-current={segment === activeSegment ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

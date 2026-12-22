import type { ReactNode } from "react";
import "./content-card.css";

type ContentCardProps = { title: string; children: ReactNode };

export function ContentCard({ title, children }: ContentCardProps) {
  return (
    <section className="card">
      <h2 className="card__title">{title}</h2>
      {children}
    </section>
  );
}

import type { ReactNode } from "react";
import "./list-layout.css";

/** Raspored stranice sa spiskom: forma levo, tabela desno. */
export function ListLayout({ children }: { children: ReactNode }) {
  return <div className="list-layout">{children}</div>;
}

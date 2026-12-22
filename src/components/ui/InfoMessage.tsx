import type { ReactNode } from "react";
import "./info-message.css";

export function InfoMessage({ children }: { children: ReactNode }) {
  return (
    <p className="info-message" role="status">
      {children}
    </p>
  );
}

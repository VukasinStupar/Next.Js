import { Suspense } from "react";
import { SchoolDashboard } from "@/components/school/SchoolDashboard";
import { SchoolNav } from "@/components/school/SchoolNav";
import { InfoMessage } from "@/components/ui/InfoMessage";
import "./home-page.css";

// Naslov i fallback su statički HTML, a SchoolDashboard server šalje
// naknadno u istom odgovoru, jer zavisi od URL-a i baze.
export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <main className="home">
      <h1>Fakultet</h1>
      <Suspense
        fallback={
          <>
            <SchoolNav />
            <InfoMessage>Učitavanje…</InfoMessage>
          </>
        }
      >
        <SchoolDashboard searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

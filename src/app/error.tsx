"use client";

import { ActionButton } from "@/components/ui/ActionButton";
import { InfoMessage } from "@/components/ui/InfoMessage";

type ErrorScreenProps = { error: unknown; retry: () => void };

export default function ErrorScreen({ retry }: ErrorScreenProps) {
  return (
    <main className="home">
      <h1>Nešto je pošlo naopako</h1>
      <InfoMessage>Pokušaj ponovo za koji trenutak.</InfoMessage>
      <div>
        <ActionButton onClick={() => retry()}>Pokušaj ponovo</ActionButton>
      </div>
    </main>
  );
}

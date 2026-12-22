import { InfoMessage } from "@/components/ui/InfoMessage";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFoundScreen() {
  return (
    <>
      <h1>Stranica ne postoji</h1>
      <InfoMessage>Adresa je pogrešna ili je zapis obrisan.</InfoMessage>
      <div>
        <LinkButton href="/">Nazad na početnu</LinkButton>
      </div>
    </>
  );
}

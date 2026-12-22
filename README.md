# Fakultet

CRUD aplikacija za profesore, studente, predmete i ocene. Next.js, PostgreSQL i običan CSS.

## Pokretanje

```bash
npm install
cp .env.example .env.local                                # upiši svoju lozinku
sudo -u postgres createuser --pwprompt fakultet           # unesi istu lozinku
sudo -u postgres createdb --owner=fakultet fakultet
npm run db:migrate
npm run dev
```

## Baza

- `npm run db:migrate` izvršava nove migracije iz foldera `migrations/`
- `npm run db:rollback` poništava poslednju migraciju (briše i podatke iz tih tabela)

Postojeću migraciju ne menjaj kad je jednom izvršena, nego dodaj novu, npr. `0002_...sql`.

## Slojevi

| Folder | Posao |
|---|---|
| `migrations/` | struktura baze |
| `src/server/database/` | konekcija |
| `src/server/models/` | tipovi podataka |
| `src/server/repositories/` | sav SQL |
| `src/server/dto/` | podaci koji od forme putuju do baze |
| `src/server/validators/` | provera podataka |
| `src/server/services/` | poslovna pravila |
| `src/server/controllers/` | server akcije koje pozivaju forme |
| `src/components/`, `src/app/` | prikaz |
| `src/lib/` | sitnice koje dele server i browser |

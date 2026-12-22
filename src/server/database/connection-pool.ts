import "server-only";
import { Pool, type QueryResultRow } from "pg";

// U dev režimu se moduli ponovo učitavaju posle svake izmene. globalThis čuva
// isti pool, da se ne bi gomilale otvorene konekcije.
const globalStore = globalThis as typeof globalThis & { schoolPool?: Pool };

function getPool(): Pool {
  if (!globalStore.schoolPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("Nedostaje DATABASE_URL. Pogledaj .env.example.");
    }
    const pool = new Pool({ connectionString, connectionTimeoutMillis: 5000 });
    // Bez ovoga bi prekid neaktivne konekcije ugasio ceo Node proces.
    pool.on("error", (error) => console.error("Greška u konekciji ka bazi:", error));
    globalStore.schoolPool = pool;
  }
  return globalStore.schoolPool;
}

/** Vrednosti uvek idu kroz `params` ($1, $2...), nikad direktno u SQL tekst. */
export async function selectRows<Row extends QueryResultRow>(
  sql: string,
  params: unknown[] = [],
): Promise<Row[]> {
  const result = await getPool().query<Row>(sql, params);
  return result.rows;
}

export type WriteResult = "ok" | "not-found" | "duplicate" | "broken-reference";

// https://www.postgresql.org/docs/current/errcodes-appendix.html
const UNIQUE_VIOLATION = "23505";
const FOREIGN_KEY_VIOLATION = "23503";

/** Izvršava INSERT/UPDATE/DELETE i očekivane greške baze pretvara u rezultat. */
export async function executeWrite(
  sql: string,
  params: unknown[],
): Promise<WriteResult> {
  try {
    const result = await getPool().query(sql, params);
    return result.rowCount === 0 ? "not-found" : "ok";
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === UNIQUE_VIOLATION) return "duplicate";
    if (code === FOREIGN_KEY_VIOLATION) return "broken-reference";
    throw error;
  }
}

import { InfoMessage } from "@/components/ui/InfoMessage";
import { LinkButton } from "@/components/ui/LinkButton";
import type { DeleteState } from "@/lib/form-state";
import { viewHref, type SchoolView } from "@/lib/school-views";
import { DeleteForm } from "./DeleteForm";
import "./entity-table.css";

export type TableRow = {
  id: number;
  /** Naziv koji se prikazuje u potvrdi brisanja. */
  name: string;
  cells: (string | number)[];
};

type EntityTableProps = {
  view: SchoolView;
  columns: string[];
  rows: TableRow[];
  deleteAction: (id: number) => Promise<DeleteState>;
};

/** Server komponenta: tabela sa dugmadima Izmeni i Obriši u svakom redu. */
export function EntityTable({ view, columns, rows, deleteAction }: EntityTableProps) {
  if (rows.length === 0) return <InfoMessage>Još nema unosa.</InfoMessage>;

  return (
    <div className="entity-table__scroll">
      <table className="entity-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
            <th scope="col">Akcije</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {row.cells.map((cell, index) => (
                <td key={columns[index]}>{cell}</td>
              ))}
              <td>
                <div className="entity-table__actions">
                  <LinkButton href={viewHref(view, row.id)}>Izmeni</LinkButton>
                  <DeleteForm name={row.name} action={deleteAction.bind(null, row.id)} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

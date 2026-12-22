export type Subject = {
  id: number;
  name: string;
  credits: number;
  professorId: number;
};

/** Podaci iz forme: isto kao Subject, ali id dodeljuje baza. */
export type SubjectInput = Omit<Subject, "id">;

/** Red za prikaz: uz strane ključeve nosi i nazive iz povezanih tabela. */
export type SubjectRow = Subject & { professorName: string };

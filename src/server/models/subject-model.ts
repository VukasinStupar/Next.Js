export type Subject = {
  id: number;
  name: string;
  credits: number;
  professorId: number;
};

/** Red za prikaz: uz strane ključeve nosi i nazive iz povezanih tabela. */
export type SubjectRow = Subject & { professorName: string };

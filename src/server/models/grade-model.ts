export type Grade = {
  id: number;
  studentId: number;
  subjectId: number;
  value: number;
};

/** Podaci iz forme: isto kao Grade, ali id dodeljuje baza. */
export type GradeInput = Omit<Grade, "id">;

/** Red za prikaz: uz strane ključeve nosi i nazive iz povezanih tabela. */
export type GradeRow = Grade & { studentName: string; subjectName: string };

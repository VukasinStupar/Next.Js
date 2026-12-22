export type Grade = {
  id: number;
  studentId: number;
  subjectId: number;
  value: number;
};

/** Red za prikaz: uz strane ključeve nosi i nazive iz povezanih tabela. */
export type GradeRow = Grade & { studentName: string; subjectName: string };

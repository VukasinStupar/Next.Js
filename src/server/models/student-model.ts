export type Student = {
  id: number;
  firstName: string;
  lastName: string;
  indexNumber: string;
};

/** Podaci iz forme: isto kao Student, ali id dodeljuje baza. */
export type StudentInput = Omit<Student, "id">;

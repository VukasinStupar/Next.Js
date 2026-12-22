export type Professor = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

/** Podaci iz forme: isto kao Professor, ali id dodeljuje baza. */
export type ProfessorInput = Omit<Professor, "id">;

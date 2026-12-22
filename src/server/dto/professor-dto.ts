/** Podaci koji od forme putuju do baze. */
export type ProfessorDto = {
  firstName: string;
  lastName: string;
  email: string;
};

export function toProfessorDto(formData: FormData): ProfessorDto {
  return {
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  };
}

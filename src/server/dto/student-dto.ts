/** Podaci koji od forme putuju do baze. */
export type StudentDto = {
  firstName: string;
  lastName: string;
  indexNumber: string;
};

export function toStudentDto(formData: FormData): StudentDto {
  return {
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    indexNumber: String(formData.get("indexNumber") ?? "").trim(),
  };
}

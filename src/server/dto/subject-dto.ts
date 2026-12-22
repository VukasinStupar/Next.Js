/** Podaci koji od forme putuju do baze. */
export type SubjectDto = {
  name: string;
  credits: number;
  professorId: number;
};

export function toSubjectDto(formData: FormData): SubjectDto {
  return {
    name: String(formData.get("name") ?? "").trim(),
    credits: Number(formData.get("credits")),
    professorId: Number(formData.get("professorId")),
  };
}

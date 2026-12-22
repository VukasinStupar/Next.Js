/** Podaci koji od forme putuju do baze. */
export type GradeDto = {
  studentId: number;
  subjectId: number;
  value: number;
};

export function toGradeDto(formData: FormData): GradeDto {
  return {
    studentId: Number(formData.get("studentId")),
    subjectId: Number(formData.get("subjectId")),
    value: Number(formData.get("value")),
  };
}

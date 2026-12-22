/** Pretvara deo URL-a u ID, ili vraća null ako to nije ispravan broj. */
export function parseId(value: string): number | null {
  return /^[1-9]\d{0,8}$/.test(value) ? Number(value) : null;
}

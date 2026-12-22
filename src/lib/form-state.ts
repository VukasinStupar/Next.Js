// Tipovi koje dele forme (browser) i kontroleri (server).
export type FormValues = Record<string, string | number>;
/** Ključ je ime polja, a `form` je greška koja važi za celu formu. */
export type FormErrors = Record<string, string>;

/** Stanje koje kontroler vraća formi (useActionState). */
export type FormState = {
  values: FormValues;
  errors: FormErrors;
  message?: string;
};

export type FormAction = (
  previousState: FormState,
  formData: FormData,
) => Promise<FormState>;

export type DeleteState = { error?: string };
export type DeleteAction = (previousState: DeleteState) => Promise<DeleteState>;

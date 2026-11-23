export type FormState = {
  ok: boolean;
  message?: string;
  reference?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

export const initialFormState: FormState = { ok: false };

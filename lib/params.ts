export function firstParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

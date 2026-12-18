/** Joins class names, skipping falsy ones. The lab components expect this helper. */
export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ')
}

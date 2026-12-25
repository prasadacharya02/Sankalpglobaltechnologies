export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatIndex(value: number | string): string {
  return String(value).padStart(2, "0");
}

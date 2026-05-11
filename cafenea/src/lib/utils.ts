// Dependency-free class merger
export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs
    .filter(Boolean)
    .map(s => String(s).trim())
    .filter(Boolean)
    .join(' ');
}

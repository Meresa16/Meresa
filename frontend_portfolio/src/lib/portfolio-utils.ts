export function parseListInput(input: string): string[] {
  return input.split(/[\n,]/).map(value => value.trim()).filter(Boolean);
}

export function isSafeExternalUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatPeriod(start?: string, end?: string, current = false): string {
  const cleanStart = start?.trim() || '';
  const cleanEnd = current ? 'Present' : end?.trim() || '';
  return [cleanStart, cleanEnd].filter(Boolean).join(' – ');
}

import { describe, expect, it } from 'vitest';
import { formatPeriod, isSafeExternalUrl, parseListInput } from './portfolio-utils';

describe('portfolio content utilities', () => {
  it('parses comma and newline separated list values', () => {
    expect(parseListInput('SQL, Python\n Power BI ,,')).toEqual(['SQL', 'Python', 'Power BI']);
  });

  it('accepts HTTP and HTTPS links only', () => {
    expect(isSafeExternalUrl('https://example.com/certificate')).toBe(true);
    expect(isSafeExternalUrl('http://example.com')).toBe(true);
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('/profile.jpg')).toBe(false);
    expect(isSafeExternalUrl('not a url')).toBe(false);
  });

  it('formats current and completed date ranges', () => {
    expect(formatPeriod('2025-01', undefined, true)).toBe('2025-01 – Present');
    expect(formatPeriod('2019-12', '2022-12')).toBe('2019-12 – 2022-12');
    expect(formatPeriod('', '')).toBe('');
  });
});

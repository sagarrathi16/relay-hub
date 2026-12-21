import { describe, it, expect } from 'vitest';
import { decodeHtmlEntities } from '../../src/shared/html-entities.js';

describe('decodeHtmlEntities bad inputs', () => {
  it('should handle null, undefined, or non-string inputs safely', () => {
    expect(() => decodeHtmlEntities(null as unknown as string)).toThrow(TypeError);
    expect(() => decodeHtmlEntities(undefined as unknown as string)).toThrow(TypeError);
    expect(() => decodeHtmlEntities(123 as unknown as string)).toThrow(TypeError);
  });

  it('should decode valid strings correctly', () => {
    expect(decodeHtmlEntities('&amp;')).toBe('&');
    expect(decodeHtmlEntities('hello')).toBe('hello');
    expect(decodeHtmlEntities('')).toBe('');
  });
});

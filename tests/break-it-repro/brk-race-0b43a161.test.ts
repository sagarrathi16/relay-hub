import { describe, it, expect } from 'vitest';
import { searchWeb } from '../../src/server/engine/wa-bot/utilities.js';

describe('searchWeb double-call race bug', () => {
  it('handles concurrent duplicate searchWeb calls correctly and supports AbortSignal', async () => {
    const controller = new AbortController();
    const query = 'test query';

    // Fire Promise.all([fn(x), fn(x)]) concurrent duplicate calls plus passing signal
    const promise1 = searchWeb(query, 5, controller.signal);
    const promise2 = searchWeb(query, 5, controller.signal);

    controller.abort();

    await expect(Promise.all([promise1, promise2])).rejects.toThrow();
  });
});

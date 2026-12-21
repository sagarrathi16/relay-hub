import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { readRuntimeFile } from '../../src/cli/config.js';

describe('readRuntimeFile bad input handling', () => {
  let scratchDir: string;

  beforeEach(() => {
    scratchDir = fs.mkdtempSync(path.join(os.tmpdir(), 'relayhub-test-'));
  });

  afterEach(() => {
    try {
      fs.rmSync(scratchDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  });

  it('throws on malformed JSON or invalid types in runtime file', () => {
    const filePath = path.join(scratchDir, '.runtime.json');
    fs.writeFileSync(filePath, '{ malformed json !!!', 'utf8');

    expect(() => readRuntimeFile(scratchDir)).toThrow();
  });

  it('throws on invalid types / missing pid in runtime file', () => {
    const filePath = path.join(scratchDir, '.runtime.json');
    fs.writeFileSync(filePath, JSON.stringify({ pid: 'not-a-number', url: 'http://localhost' }), 'utf8');

    expect(() => readRuntimeFile(scratchDir)).toThrow();
  });
});

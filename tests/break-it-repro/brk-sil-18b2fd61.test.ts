import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { computeMediaDHashes } from "../../src/server/engine/dedup.js";

describe("computeMediaDHashes silent failure bug", () => {
  let scratchDir: string;

  beforeEach(() => {
    scratchDir = fs.mkdtempSync(path.join(os.tmpdir(), "dedup-test-"));
  });

  afterEach(() => {
    if (scratchDir) {
      fs.rmSync(scratchDir, { recursive: true, force: true });
    }
  });

  it("should reject or throw when a fetch implementation fails instead of silently swallowing the error", async () => {
    const badFetch = vi.fn().mockRejectedValue(new Error("Network failure"));

    const media = [{ type: "image" as const, url: "https://example.com/image.jpg" }];

    await expect(
      computeMediaDHashes(media, { fetchImpl: badFetch } as any)
    ).rejects.toThrow();
  });
});

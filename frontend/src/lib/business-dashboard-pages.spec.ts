import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
describe("Business dashboard page boundaries", () => {
  it("keeps the business TikTok configuration limited to the Pixel", () => {
    const tracking = readFileSync(
      resolve(process.cwd(), "src", "features/analytics/components/BusinessTikTokConfigPage.tsx"),
      "utf8",
    );
    expect(tracking).not.toContain("AdAccountTab");
    expect(tracking).toContain("BusinessTikTokPixelConfigPage");
  });
});

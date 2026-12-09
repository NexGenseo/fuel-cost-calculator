import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getCanonicalUrl } from "./site";

const LEGAL_PAGE_FILES = [
  "app/privacy-policy/page.tsx",
  "app/terms-of-use/page.tsx",
  "app/disclaimer/page.tsx",
  "app/cookie-policy/page.tsx",
  "app/about/page.tsx",
  "app/contact/page.tsx",
  "app/methodology/page.tsx",
  "app/editorial-policy/page.tsx",
] as const;

describe("legal and trust pages quality checks", () => {
  it("contains no placeholder tokens, TODO, lorem, or em dashes", () => {
    for (const relPath of LEGAL_PAGE_FILES) {
      const fullPath = path.resolve(process.cwd(), relPath);
      const source = fs.readFileSync(fullPath, "utf8");

      expect(source).not.toMatch(/\bTODO\b/i);
      expect(source).not.toMatch(/\blorem\b/i);
      expect(source).not.toContain("—");
      expect(source).not.toContain("–");
      // Ensure no bracketed placeholder tokens like [EMAIL] or [DOMAIN]
      expect(source).not.toMatch(/\[[A-Za-z_ ]+\]/);
      expect(source).toContain("export const metadata");
      expect(source).toContain("LegalPageLayout");
    }
  });

  it("derives canonical URLs cleanly", () => {
    expect(getCanonicalUrl("/privacy-policy")).toMatch(/\/privacy-policy$/);
    expect(getCanonicalUrl("about")).toMatch(/\/about$/);
  });
});

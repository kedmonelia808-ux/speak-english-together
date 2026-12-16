import { describe, expect, it } from "vitest";

import { LANGUAGES, PACKS, isPackUnlocked, packPrice } from "@/lib/lessons";

describe("lesson packs", () => {
  it("has 15 sentences in every pack, translated into every language", () => {
    for (const pack of PACKS) {
      expect(pack.sentences).toHaveLength(15);
      for (const s of pack.sentences) {
        for (const l of LANGUAGES) expect(s.translations[l.code]).toBeTruthy();
      }
    }
  });

  it("starts with home conversations, then business", () => {
    expect(PACKS[0]?.id).toBe("home");
    expect(PACKS[1]?.id).toBe("business");
  });

  it("makes the first 15 sentences free and every later pack $3", () => {
    expect(packPrice(0)).toBe(0);
    PACKS.slice(1).forEach((_, i) => expect(packPrice(i + 1)).toBe(3));
  });

  it("keeps paid packs locked until that pack is bought", () => {
    expect(isPackUnlocked(0, [])).toBe(true);
    expect(isPackUnlocked(1, [])).toBe(false);
    expect(isPackUnlocked(2, ["business"])).toBe(false);
    expect(isPackUnlocked(1, ["business"])).toBe(true);
  });
});

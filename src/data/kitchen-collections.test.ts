import { expect, it } from "vitest";
import { getProductsBySubcategory, getSubcategory } from "./catalog";

it("keeps serving trays separate from cutting boards across both product sources", () => {
  const kitchen = "kitchen-and-bar";
  const trays = getProductsBySubcategory(kitchen, "serving-trays");
  const boards = getProductsBySubcategory(kitchen, "cutting-boards");
  const traySkus = ["GFT1170", "GFT1171", "GFT1172", "GFT572", "GFT573"];
  expect(trays.map(p => p.sku)).toEqual(expect.arrayContaining(traySkus));
  expect(boards.map(p => p.sku)).toEqual(expect.arrayContaining(["GFT160", "BCHBF"]));
  expect(boards.some(p => traySkus.includes(p.sku) || p.sku === "GFT034")).toBe(false);
  for (const items of [boards, trays]) {
    const tile = getSubcategory(kitchen, items[0].subcategorySlug)?.subcategory;
    expect(tile?.productCount).toBe(items.length);
    expect(items.every(p => p.subcategoryName === tile?.name)).toBe(true);
  }
});

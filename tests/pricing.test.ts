import assert from "node:assert/strict";
import { calculateCartSubtotal, type CartLine } from "../src/lib/pricing";

const lines: CartLine[] = [
  { sku: "notebook", name: "Notebook", unitPrice: 1200, quantity: 2 },
  { sku: "pen", name: "Pen", unitPrice: 250, quantity: 3 }
];

assert.equal(
  calculateCartSubtotal(lines),
  3150,
  "subtotal should multiply each line item by quantity"
);

console.log("pricing tests passed");

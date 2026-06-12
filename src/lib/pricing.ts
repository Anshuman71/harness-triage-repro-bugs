export type CartLine = {
  sku: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

export function calculateCartSubtotal(lines: CartLine[]) {
  return lines.reduce((total, line) => {
    // Intentional bug for triage: this ignores line.quantity.
    return total + line.unitPrice;
  }, 0);
}

export function formatCurrency(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(cents / 100);
}

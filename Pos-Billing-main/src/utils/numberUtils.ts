export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function calculateTotal(
  subtotal: number,
  tax: number,
  discount: number
): number {
  return subtotal + tax - discount;
}

export function calculateTax(
  subtotal: number,
  taxPercentage: number
): number {
  return (subtotal * taxPercentage) / 100;
}

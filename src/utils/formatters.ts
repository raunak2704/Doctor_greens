/**
 * Standard Indian Rupee (INR) currency formatter
 */
export function formatINR(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}


/** 720 -> "30 days", 24 -> "24 hours" */
export function duration(hours: number): string {
  return hours >= 48 && hours % 24 === 0 ? `${hours / 24} days` : `${hours} hours`;
}

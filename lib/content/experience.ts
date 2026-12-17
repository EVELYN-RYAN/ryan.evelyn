// Professional engineering roles. `end: null` means current.
// Months are 1-based (1 = January).
type Role = { label: string; start: [number, number]; end: [number, number] | null };

export const roles: Role[] = [
  { label: "Able — Full-Stack Intern", start: [2020, 12], end: [2021, 9] },
  { label: "Domo / Progress — QA → Software Engineer", start: [2022, 5], end: null },
];

function monthIndex([year, month]: [number, number]) {
  return year * 12 + (month - 1);
}

/** Total months worked across all roles, as of `now`. */
export function totalMonths(now: Date = new Date()): number {
  const current: [number, number] = [now.getFullYear(), now.getMonth() + 1];
  return roles.reduce(
    (sum, r) => sum + Math.max(0, monthIndex(r.end ?? current) - monthIndex(r.start)),
    0,
  );
}

/** Whole years of experience, rounded down. */
export function yearsOfExperience(now: Date = new Date()): number {
  return Math.floor(totalMonths(now) / 12);
}

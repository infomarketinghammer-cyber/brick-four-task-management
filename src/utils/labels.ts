/**
 * Human-friendly labels for internal enum values shown in the UI.
 */

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Admin',
  DEPT_HEAD: 'Department Head',
  TEAM_LEAD: 'Team Lead',
  EXECUTIVE: 'Executive',
};

/** "DEPT_HEAD" -> "Department Head". Unknown values are title-cased ("SOME_ROLE" -> "Some Role"). */
export function roleLabel(role?: string | null): string {
  if (!role) return '';
  return (
    ROLE_LABELS[role] ||
    role
      .toLowerCase()
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  );
}

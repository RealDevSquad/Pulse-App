import { TriangleAlert } from 'lucide-react';

const MESSAGE = 'The audit log can miss task reassignments and unassignments, so the previous assignee may be missing from a task’s history.';
const ISSUE_LABEL = 'Pulse-App#20';
const ISSUE_URL = 'https://github.com/RealDevSquad/Pulse-App/issues/20';

export function TaskAssigneeAuditWarning() {
  return (
    <aside className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
      <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-x-4 sm:flex-row sm:items-center sm:justify-between">
        <p>{MESSAGE}</p>
        <a
          href={ISSUE_URL}
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm font-medium underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {ISSUE_LABEL}
        </a>
      </div>
    </aside>
  );
}

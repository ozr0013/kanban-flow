import type { ColumnId, Priority, Task } from '../types';

/** Generate a unique ID with a prefix for readability */
export function generateId(prefix: string = 'task'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/** Format an ISO date string to a human-readable relative time */
export function formatRelativeDate(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** Get tasks belonging to a specific column */
export function getTasksByColumn(tasks: Task[], columnId: ColumnId): Task[] {
  return tasks.filter((task) => task.columnId === columnId);
}

/** Filter tasks by priority and/or label */
export function filterTasks(
  tasks: Task[],
  priorityFilter: Priority | null,
  labelFilter: string | null
): Task[] {
  return tasks.filter((task) => {
    const matchesPriority = priorityFilter === null || task.priority === priorityFilter;
    const matchesLabel =
      labelFilter === null || task.labels.some((label) => label.id === labelFilter);
    return matchesPriority && matchesLabel;
  });
}

/** Get the column order index for sorting purposes */
export function getColumnOrder(columnId: ColumnId): number {
  const order: Record<ColumnId, number> = {
    backlog: 0,
    'in-progress': 1,
    review: 2,
    done: 3,
  };
  return order[columnId];
}

/** Sort tasks by priority weight (urgent first) */
export function sortTasksByPriority(tasks: Task[]): Task[] {
  const priorityWeight: Record<Priority, number> = {
    urgent: 0,
    high: 1,
    medium: 2,
    low: 3,
  };
  return [...tasks].sort(
    (a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]
  );
}

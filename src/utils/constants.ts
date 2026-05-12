import type { ColumnId, Label, Priority, Task } from '../types';

export const COLUMN_CONFIG: { id: ColumnId; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; dotColor: string }> = {
  low: { label: 'Low', color: 'text-emerald-400', dotColor: 'bg-emerald-400' },
  medium: { label: 'Medium', color: 'text-yellow-400', dotColor: 'bg-yellow-400' },
  high: { label: 'High', color: 'text-orange-400', dotColor: 'bg-orange-400' },
  urgent: { label: 'Urgent', color: 'text-red-400', dotColor: 'bg-red-400' },
};

export const AVAILABLE_LABELS: Label[] = [
  { id: 'label-bug', name: 'Bug', color: 'bg-red-500/20 text-red-300 ring-red-500/30' },
  { id: 'label-feature', name: 'Feature', color: 'bg-violet-500/20 text-violet-300 ring-violet-500/30' },
  { id: 'label-improvement', name: 'Improvement', color: 'bg-blue-500/20 text-blue-300 ring-blue-500/30' },
  { id: 'label-design', name: 'Design', color: 'bg-pink-500/20 text-pink-300 ring-pink-500/30' },
  { id: 'label-devops', name: 'DevOps', color: 'bg-amber-500/20 text-amber-300 ring-amber-500/30' },
  { id: 'label-docs', name: 'Docs', color: 'bg-teal-500/20 text-teal-300 ring-teal-500/30' },
];

export const MOCK_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment to staging environment.',
    priority: 'high',
    labels: [AVAILABLE_LABELS[4]],
    columnId: 'backlog',
    createdAt: '2026-05-01T10:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Design onboarding flow',
    description: 'Create wireframes and high-fidelity mockups for the new user onboarding experience.',
    priority: 'medium',
    labels: [AVAILABLE_LABELS[3]],
    columnId: 'backlog',
    createdAt: '2026-05-02T09:30:00Z',
  },
  {
    id: 'task-3',
    title: 'Fix auth token refresh bug',
    description: 'Users are getting logged out unexpectedly when their refresh token expires during active sessions.',
    priority: 'urgent',
    labels: [AVAILABLE_LABELS[0]],
    columnId: 'in-progress',
    createdAt: '2026-05-03T14:00:00Z',
  },
  {
    id: 'task-4',
    title: 'Implement search API endpoint',
    description: 'Build the full-text search endpoint with filtering, pagination, and relevance scoring.',
    priority: 'high',
    labels: [AVAILABLE_LABELS[1]],
    columnId: 'in-progress',
    createdAt: '2026-05-04T11:00:00Z',
  },
  {
    id: 'task-5',
    title: 'Add dark mode toggle',
    description: 'Allow users to switch between light and dark themes with system preference detection.',
    priority: 'low',
    labels: [AVAILABLE_LABELS[1], AVAILABLE_LABELS[3]],
    columnId: 'backlog',
    createdAt: '2026-05-05T16:00:00Z',
  },
  {
    id: 'task-6',
    title: 'Review PR #247 — billing module',
    description: 'Code review for the new billing module including Stripe integration and webhook handling.',
    priority: 'high',
    labels: [AVAILABLE_LABELS[1]],
    columnId: 'review',
    createdAt: '2026-05-06T08:00:00Z',
  },
  {
    id: 'task-7',
    title: 'Update API documentation',
    description: 'Document new endpoints added in v2.3 including request/response examples and error codes.',
    priority: 'medium',
    labels: [AVAILABLE_LABELS[5]],
    columnId: 'review',
    createdAt: '2026-05-07T13:00:00Z',
  },
  {
    id: 'task-8',
    title: 'Migrate database to PostgreSQL 16',
    description: 'Completed migration from PostgreSQL 14 to 16 with zero-downtime deployment strategy.',
    priority: 'high',
    labels: [AVAILABLE_LABELS[4]],
    columnId: 'done',
    createdAt: '2026-04-28T10:00:00Z',
  },
  {
    id: 'task-9',
    title: 'Improve table component performance',
    description: 'Virtualize large data tables to reduce DOM nodes and improve rendering speed for 10k+ rows.',
    priority: 'medium',
    labels: [AVAILABLE_LABELS[2]],
    columnId: 'in-progress',
    createdAt: '2026-05-08T09:00:00Z',
  },
  {
    id: 'task-10',
    title: 'Add email notification preferences',
    description: 'Let users configure which email notifications they receive and their delivery frequency.',
    priority: 'low',
    labels: [AVAILABLE_LABELS[1]],
    columnId: 'done',
    createdAt: '2026-04-25T15:00:00Z',
  },
];

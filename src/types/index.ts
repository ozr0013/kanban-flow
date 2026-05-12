export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type ColumnId = 'backlog' | 'in-progress' | 'review' | 'done';

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  labels: Label[];
  columnId: ColumnId;
  createdAt: string;
}

export interface Column {
  id: ColumnId;
  title: string;
  tasks: Task[];
}

export interface BoardState {
  tasks: Task[];
  filterPriority: Priority | null;
  filterLabel: string | null;
}

export type BoardAction =
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'createdAt'> }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'MOVE_TASK'; payload: { taskId: string; targetColumnId: ColumnId } }
  | { type: 'SET_FILTER_PRIORITY'; payload: Priority | null }
  | { type: 'SET_FILTER_LABEL'; payload: string | null };

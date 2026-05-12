import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ColumnId, Label, Priority, Task } from '../types';
import { useBoard } from '../hooks/useBoard';

interface BoardContextValue {
  tasks: Task[];
  filteredTasks: Task[];
  filterPriority: Priority | null;
  filterLabel: string | null;
  totalTaskCount: number;
  allLabels: Label[];
  getColumnTasks: (columnId: ColumnId) => Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, targetColumnId: ColumnId) => void;
  setFilterPriority: (priority: Priority | null) => void;
  setFilterLabel: (labelId: string | null) => void;
  selectedTask: Task | null;
  setSelectedTask: (task: Task | null) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
  addModalColumnId: ColumnId;
  setAddModalColumnId: (columnId: ColumnId) => void;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const board = useBoard();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addModalColumnId, setAddModalColumnId] = useState<ColumnId>('backlog');

  return (
    <BoardContext.Provider
      value={{
        ...board,
        selectedTask,
        setSelectedTask,
        isAddModalOpen,
        setIsAddModalOpen,
        addModalColumnId,
        setAddModalColumnId,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
}

export function useBoardContext(): BoardContextValue {
  const context = useContext(BoardContext);
  if (context === null) {
    throw new Error('useBoardContext must be used within a BoardProvider');
  }
  return context;
}

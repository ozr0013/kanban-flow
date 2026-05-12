import { useState, useCallback } from 'react';
import type { ColumnId } from '../types';
import { useBoardContext } from '../context/BoardContext';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

interface ColumnProps {
  id: ColumnId;
  title: string;
}

export default function Column({ id, title }: ColumnProps) {
  const { getColumnTasks, moveTask, setIsAddModalOpen, setAddModalColumnId } =
    useBoardContext();
  const [isDragOver, setIsDragOver] = useState(false);

  const tasks = getColumnTasks(id);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    // Only trigger when leaving the column itself, not its children
    if (event.currentTarget === event.target) {
      setIsDragOver(false);
    }
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragOver(false);

      const taskId = event.dataTransfer.getData('text/plain');
      if (taskId) {
        moveTask(taskId, id);
      }
    },
    [moveTask, id]
  );

  const handleAddTaskToColumn = () => {
    setAddModalColumnId(id);
    setIsAddModalOpen(true);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col min-w-[280px] max-w-[320px] w-full rounded-xl transition-all duration-200 ${
        isDragOver ? 'drag-over' : ''
      }`}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-semibold text-zinc-300">{title}</h2>
          <span className="text-xs font-medium text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={handleAddTaskToColumn}
          className="w-6 h-6 rounded-md flex items-center justify-center text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/80 transition-all duration-200"
          aria-label={`Add task to ${title}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-2.5 px-1.5 pb-3 flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
        {tasks.length === 0 ? (
          <EmptyState columnTitle={title} />
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import type { Task } from '../types';
import { PRIORITY_CONFIG } from '../utils/constants';
import { formatRelativeDate } from '../utils/helpers';
import { useBoardContext } from '../context/BoardContext';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { setSelectedTask } = useBoardContext();
  const [isDragging, setIsDragging] = useState(false);
  const priorityConfig = PRIORITY_CONFIG[task.priority];

  const handleDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('text/plain', task.id);
    event.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleCardClick = () => {
    setSelectedTask(task);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedTask(task);
    }
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      className={`glass-card p-3.5 cursor-grab active:cursor-grabbing transition-all duration-200 hover:border-zinc-600/70 hover:scale-[1.01] hover:shadow-lg hover:shadow-black/20 group ${
        isDragging ? 'dragging' : ''
      }`}
    >
      {/* Priority indicator and date */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${priorityConfig.dotColor}`} />
          <span className={`text-xs font-medium ${priorityConfig.color}`}>
            {priorityConfig.label}
          </span>
        </div>
        <span className="text-xs text-zinc-500">{formatRelativeDate(task.createdAt)}</span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium text-zinc-200 mb-1.5 line-clamp-2 group-hover:text-zinc-100">
        {task.title}
      </h3>

      {/* Description preview */}
      {task.description && (
        <p className="text-xs text-zinc-500 line-clamp-2 mb-2.5">{task.description}</p>
      )}

      {/* Labels */}
      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {task.labels.map((label) => (
            <span
              key={label.id}
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full ring-1 ${label.color}`}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

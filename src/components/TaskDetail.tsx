import { useState } from 'react';
import type { ColumnId, Label, Priority } from '../types';
import { useBoardContext } from '../context/BoardContext';
import { AVAILABLE_LABELS, COLUMN_CONFIG, PRIORITY_CONFIG } from '../utils/constants';
import { formatRelativeDate } from '../utils/helpers';

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'urgent'];

export default function TaskDetail() {
  const { selectedTask, setSelectedTask, deleteTask } = useBoardContext();
  const [isEditing, setIsEditing] = useState(false);

  if (!selectedTask) return null;

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      setSelectedTask(null);
      setIsEditing(false);
    }
  };

  const handleClose = () => {
    setSelectedTask(null);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteTask(selectedTask.id);
    setSelectedTask(null);
  };

  if (isEditing) {
    return (
      <TaskDetailEdit
        onClose={() => setIsEditing(false)}
        onBackdropClick={handleBackdropClick}
      />
    );
  }

  const priorityConfig = PRIORITY_CONFIG[selectedTask.priority];
  const columnTitle = COLUMN_CONFIG.find((c) => c.id === selectedTask.columnId)?.title ?? '';

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="glass-surface w-full max-w-lg mx-4 p-6 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${priorityConfig.dotColor}`} />
            <span className={`text-sm font-medium ${priorityConfig.color}`}>
              {priorityConfig.label} Priority
            </span>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <h2 className="text-lg font-semibold text-zinc-100 mb-2">{selectedTask.title}</h2>

        {selectedTask.description && (
          <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{selectedTask.description}</p>
        )}

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs text-zinc-500 bg-zinc-800/80 px-2.5 py-1 rounded-full">
            {columnTitle}
          </span>
          <span className="text-xs text-zinc-500">
            Created {formatRelativeDate(selectedTask.createdAt)}
          </span>
        </div>

        {selectedTask.labels.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {selectedTask.labels.map((label) => (
              <span
                key={label.id}
                className={`text-xs font-medium px-2.5 py-0.5 rounded-full ring-1 ${label.color}`}
              >
                {label.name}
              </span>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800/60">
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200"
          >
            Delete
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

/** Inline edit form for the selected task */
function TaskDetailEdit({
  onClose,
  onBackdropClick,
}: {
  onClose: () => void;
  onBackdropClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const { selectedTask, updateTask, setSelectedTask } = useBoardContext();

  // Safe to assert non-null — parent only renders this when selectedTask exists
  const task = selectedTask!;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [columnId, setColumnId] = useState<ColumnId>(task.columnId);
  const [labels, setLabels] = useState<Label[]>(task.labels);

  const handleToggleLabel = (label: Label) => {
    setLabels((prev) =>
      prev.some((l) => l.id === label.id)
        ? prev.filter((l) => l.id !== label.id)
        : [...prev, label]
    );
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const updatedTask = {
      ...task,
      title: trimmedTitle,
      description: description.trim(),
      priority,
      columnId,
      labels,
    };

    updateTask(updatedTask);
    setSelectedTask(updatedTask);
    onClose();
  };

  return (
    <div
      onClick={onBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="glass-surface w-full max-w-lg mx-4 p-6 shadow-2xl shadow-black/40">
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Edit Task</h2>
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            className="w-full px-3 py-2.5 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none transition-all duration-200"
          />
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Priority</label>
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 text-xs font-medium py-1.5 rounded-lg border transition-all duration-200 ${
                    priority === p
                      ? `${PRIORITY_CONFIG[p].color} border-current bg-current/10`
                      : 'text-zinc-500 border-zinc-700/50 hover:border-zinc-600'
                  }`}
                >
                  {PRIORITY_CONFIG[p].label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Column</label>
            <select
              value={columnId}
              onChange={(e) => setColumnId(e.target.value as ColumnId)}
              className="w-full px-3 py-2 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-300 focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
            >
              {COLUMN_CONFIG.map((col) => (
                <option key={col.id} value={col.id}>{col.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Labels</label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_LABELS.map((label) => {
                const isSelected = labels.some((l) => l.id === label.id);
                return (
                  <button
                    key={label.id}
                    type="button"
                    onClick={() => handleToggleLabel(label)}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ring-1 transition-all duration-200 ${
                      isSelected
                        ? label.color
                        : 'text-zinc-500 ring-zinc-700/50 hover:ring-zinc-600'
                    }`}
                  >
                    {label.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-violet-500/25"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

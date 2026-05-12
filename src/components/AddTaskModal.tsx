import { useState } from 'react';
import type { ColumnId, Label, Priority } from '../types';
import { useBoardContext } from '../context/BoardContext';
import { AVAILABLE_LABELS, COLUMN_CONFIG, PRIORITY_CONFIG } from '../utils/constants';

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'urgent'];

export default function AddTaskModal() {
  const { isAddModalOpen, setIsAddModalOpen, addModalColumnId, addTask } = useBoardContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [columnId, setColumnId] = useState<ColumnId>(addModalColumnId);
  const [selectedLabels, setSelectedLabels] = useState<Label[]>([]);

  // Sync column when modal opens with a different default
  if (isAddModalOpen && columnId !== addModalColumnId) {
    setColumnId(addModalColumnId);
  }

  if (!isAddModalOpen) return null;

  const handleToggleLabel = (label: Label) => {
    setSelectedLabels((prev) =>
      prev.some((l) => l.id === label.id)
        ? prev.filter((l) => l.id !== label.id)
        : [...prev, label]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    addTask({
      title: trimmedTitle,
      description: description.trim(),
      priority,
      labels: selectedLabels,
      columnId,
    });

    resetAndClose();
  };

  const resetAndClose = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setSelectedLabels([]);
    setIsAddModalOpen(false);
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      resetAndClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="glass-surface w-full max-w-lg mx-4 p-6 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-zinc-100">New Task</h2>
          <button
            onClick={resetAndClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            className="w-full px-3 py-2.5 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200"
          />

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none transition-all duration-200"
          />

          <div className="flex gap-4">
            <div className="flex-1">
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
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Column</label>
            <select
              value={columnId}
              onChange={(e) => setColumnId(e.target.value as ColumnId)}
              className="w-full px-3 py-2 text-sm bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-zinc-300 focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
            >
              {COLUMN_CONFIG.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Labels</label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_LABELS.map((label) => {
                const isSelected = selectedLabels.some((l) => l.id === label.id);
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
              onClick={resetAndClose}
              className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-violet-500/25"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

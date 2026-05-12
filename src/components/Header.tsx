import { useBoardContext } from '../context/BoardContext';
import { PRIORITY_CONFIG, AVAILABLE_LABELS } from '../utils/constants';
import type { Priority } from '../types';

const PRIORITY_OPTIONS: (Priority | null)[] = [null, 'low', 'medium', 'high', 'urgent'];

export default function Header() {
  const {
    totalTaskCount,
    filterPriority,
    filterLabel,
    setFilterPriority,
    setFilterLabel,
    setIsAddModalOpen,
    setAddModalColumnId,
  } = useBoardContext();

  const handleAddTask = () => {
    setAddModalColumnId('backlog');
    setIsAddModalOpen(true);
  };

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-6 py-4 border-b border-zinc-800/60">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-zinc-100">Kanban Flow</h1>
        </div>
        <span className="text-sm text-zinc-500">{totalTaskCount} tasks</span>
      </div>

      <div className="flex items-center gap-3">
        {/* Priority filter */}
        <select
          value={filterPriority ?? ''}
          onChange={(e) =>
            setFilterPriority(e.target.value === '' ? null : (e.target.value as Priority))
          }
          className="glass-card px-3 py-1.5 text-sm text-zinc-300 bg-zinc-800/50 border-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
        >
          {PRIORITY_OPTIONS.map((priority) => (
            <option key={priority ?? 'all'} value={priority ?? ''}>
              {priority === null
                ? 'All Priorities'
                : PRIORITY_CONFIG[priority].label}
            </option>
          ))}
        </select>

        {/* Label filter */}
        <select
          value={filterLabel ?? ''}
          onChange={(e) => setFilterLabel(e.target.value === '' ? null : e.target.value)}
          className="glass-card px-3 py-1.5 text-sm text-zinc-300 bg-zinc-800/50 border-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
        >
          <option value="">All Labels</option>
          {AVAILABLE_LABELS.map((label) => (
            <option key={label.id} value={label.id}>
              {label.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddTask}
          className="flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/25"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Task
        </button>
      </div>
    </header>
  );
}

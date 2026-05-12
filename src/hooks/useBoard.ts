import { useReducer, useCallback, useMemo } from 'react';
import type { BoardState, BoardAction, ColumnId, Priority, Task } from '../types';
import { MOCK_TASKS } from '../utils/constants';
import { generateId, filterTasks, getTasksByColumn, sortTasksByPriority } from '../utils/helpers';

const initialState: BoardState = {
  tasks: MOCK_TASKS,
  filterPriority: null,
  filterLabel: null,
};

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            ...action.payload,
            id: generateId(),
            createdAt: new Date().toISOString(),
          },
        ],
      };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case 'MOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId
            ? { ...task, columnId: action.payload.targetColumnId }
            : task
        ),
      };

    case 'SET_FILTER_PRIORITY':
      return { ...state, filterPriority: action.payload };

    case 'SET_FILTER_LABEL':
      return { ...state, filterLabel: action.payload };

    default:
      return state;
  }
}

export function useBoard() {
  const [state, dispatch] = useReducer(boardReducer, initialState);

  const filteredTasks = useMemo(
    () => filterTasks(state.tasks, state.filterPriority, state.filterLabel),
    [state.tasks, state.filterPriority, state.filterLabel]
  );

  const getColumnTasks = useCallback(
    (columnId: ColumnId): Task[] => {
      return sortTasksByPriority(getTasksByColumn(filteredTasks, columnId));
    },
    [filteredTasks]
  );

  const addTask = useCallback(
    (task: Omit<Task, 'id' | 'createdAt'>) => {
      dispatch({ type: 'ADD_TASK', payload: task });
    },
    []
  );

  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  }, []);

  const moveTask = useCallback((taskId: string, targetColumnId: ColumnId) => {
    dispatch({ type: 'MOVE_TASK', payload: { taskId, targetColumnId } });
  }, []);

  const setFilterPriority = useCallback((priority: Priority | null) => {
    dispatch({ type: 'SET_FILTER_PRIORITY', payload: priority });
  }, []);

  const setFilterLabel = useCallback((labelId: string | null) => {
    dispatch({ type: 'SET_FILTER_LABEL', payload: labelId });
  }, []);

  const totalTaskCount = state.tasks.length;

  const allLabels = useMemo(() => {
    const labelMap = new Map<string, { id: string; name: string; color: string }>();
    state.tasks.forEach((task) =>
      task.labels.forEach((label) => labelMap.set(label.id, label))
    );
    return Array.from(labelMap.values());
  }, [state.tasks]);

  return {
    tasks: state.tasks,
    filteredTasks,
    filterPriority: state.filterPriority,
    filterLabel: state.filterLabel,
    totalTaskCount,
    allLabels,
    getColumnTasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    setFilterPriority,
    setFilterLabel,
  };
}

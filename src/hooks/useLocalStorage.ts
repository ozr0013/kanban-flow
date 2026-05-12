import { useState, useCallback } from 'react';

/**
 * A hook that mirrors the useState API but could be extended to persist to localStorage.
 * Currently uses in-memory state only, keeping the interface consistent
 * so persistence can be added later without refactoring consumers.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // key is accepted for API compatibility but unused in this in-memory version
  void key;

  const [storedValue, setStoredValue] = useState<T>(initialValue);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => {
      const nextValue = value instanceof Function ? value(prev) : value;
      return nextValue;
    });
  }, []);

  return [storedValue, setValue] as const;
}

import { useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';
import type { EventCategory, LogEntry } from './types';

const MAX_ENTRIES = 500;
const PROGRESS_SAMPLE_EVERY_N = 5;

let idCounter = 0;
const nextId = (): string => {
  idCounter += 1;
  return `${Date.now().toString(36)}-${idCounter}`;
};

export interface UseEventLogResult {
  entries: LogEntry[];
  push: (event: string, category: EventCategory, payload: unknown) => void;
  pushProgress: (payload: unknown) => void;
  clear: () => void;
  toText: () => string;
}

export function useEventLog(): UseEventLogResult {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const progressCounterRef = useRef(0);

  const push = useCallback(
    (event: string, category: EventCategory, payload: unknown) => {
      const entry: LogEntry = {
        id: nextId(),
        timestamp: Date.now(),
        platform: Platform.OS,
        event,
        category,
        payload,
      };
      // Mirror to Metro/console for out-of-app inspection.
      console.log(
        `[HARNESS] ${entry.timestamp} ${entry.platform} ${event} ` +
          JSON.stringify(payload),
      );
      setEntries((prev) => {
        const next = [entry, ...prev];
        return next.length > MAX_ENTRIES ? next.slice(0, MAX_ENTRIES) : next;
      });
    },
    [],
  );

  const pushProgress = useCallback(
    (payload: unknown) => {
      progressCounterRef.current += 1;
      if (progressCounterRef.current % PROGRESS_SAMPLE_EVERY_N !== 0) {
        return;
      }
      push('onProgress', 'other', payload);
    },
    [push],
  );

  const clear = useCallback(() => {
    progressCounterRef.current = 0;
    setEntries([]);
  }, []);

  const toText = useCallback((): string => {
    // Reverse so the text dump reads forward-in-time even though display is newest-first.
    const ordered = [...entries].reverse();
    return ordered
      .map((e) => {
        const ts = new Date(e.timestamp).toISOString();
        const payload = JSON.stringify(e.payload, null, 2);
        return `[${ts}] [${e.platform}] ${e.event}\n${payload}`;
      })
      .join('\n\n');
  }, [entries]);

  return { entries, push, pushProgress, clear, toText };
}

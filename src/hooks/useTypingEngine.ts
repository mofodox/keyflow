import { useSyncExternalStore } from 'react';
import { TypingEngine } from '../engine/TypingEngine';
import type { EngineSnapshot, TestConfig } from '../types';

const engine = new TypingEngine({
  mode: 'time',
  duration: 30,
  wordCount: 25,
  quoteLength: 'medium',
});

const subscribe = (listener: () => void) => engine.subscribe(listener);
const getSnapshot = (): EngineSnapshot => engine.getSnapshot();

export function useTypingEngine() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);

  return {
    snapshot,
    updateConfig: (partial: Partial<TestConfig>) => engine.updateConfig(partial),
    reset: () => engine.reset(),
    repeat: () => engine.repeat(),
    handleKey: (key: string) => engine.handleKey(key),
  };
}

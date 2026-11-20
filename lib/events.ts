/**
 * A tiny in-memory "topic" the visitor's actions are published to.
 * Rendered by <EventStream /> as a Kafka-style log. Client-only.
 */

export interface StreamEvent {
  id: number;
  partition: number;
  offset: number;
  key: string;
  value: string;
  ts: number;
}

const PARTITIONS = 3;
const MAX_EVENTS = 50;
const EMPTY: readonly StreamEvent[] = [];

let events: readonly StreamEvent[] = EMPTY;
const offsets = new Array<number>(PARTITIONS).fill(0);
const listeners = new Set<() => void>();
const seenOnce = new Set<string>();
let nextId = 0;

function partitionFor(key: string): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
  return Math.abs(h) % PARTITIONS;
}

/** Publish `key=value` to the stream, e.g. emit('section.viewed', 'projects'). */
export function emit(key: string, value: string): void {
  const partition = partitionFor(key);
  const offset = offsets[partition] ?? 0;
  offsets[partition] = offset + 1;
  const event: StreamEvent = { id: nextId++, partition, offset, key, value, ts: Date.now() };
  events = [...events.slice(-(MAX_EVENTS - 1)), event];
  listeners.forEach((l) => l());
}

/** Emit only the first time a given key/value pair is seen this page view. */
export function emitOnce(key: string, value: string): void {
  const id = `${key}=${value}`;
  if (seenOnce.has(id)) return;
  seenOnce.add(id);
  emit(key, value);
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getSnapshot = (): readonly StreamEvent[] => events;
export const getServerSnapshot = (): readonly StreamEvent[] => EMPTY;

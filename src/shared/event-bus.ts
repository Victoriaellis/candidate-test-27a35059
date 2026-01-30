import { DomainEvents } from "./types";

type EventHandler<T> = (payload: T) => void;

const listeners = new Map<keyof DomainEvents, Set<EventHandler<any>>>();

export function subscribe<K extends keyof DomainEvents>(
  event: K,
  handler: EventHandler<DomainEvents[K]>,
) {
  if (!listeners.has(event)) {
    listeners.set(event, new Set());
  }

  listeners.get(event)!.add(handler as EventHandler<any>);

  return () => {
    listeners.get(event)?.delete(handler as EventHandler<any>);
  };
}

export function emit<K extends keyof DomainEvents>(
  event: K,
  payload: DomainEvents[K],
) {
  listeners.get(event)?.forEach((handler) => handler(payload));
}

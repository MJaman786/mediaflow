import type { MediaEvent } from './types'

export type MediaEventListener = (event: MediaEvent) => void

export function createEmitter() {
  const listeners = new Set<MediaEventListener>()

  function emit(event: MediaEvent) {
    for (const listener of listeners) {
      listener(event)
    }
  }

  function subscribe(listener: MediaEventListener) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  return {
    emit,
    subscribe,
    listenerCount: () => listeners.size,
  }
}

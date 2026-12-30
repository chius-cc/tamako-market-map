export interface CameraTransform {
  scale: number;
  x: number;
  y: number;
}

export interface CameraStore {
  get: () => CameraTransform;
  set: (next: CameraTransform) => void;
  subscribe: (listener: (t: CameraTransform) => void) => () => void;
}

export function createCameraStore(initial: CameraTransform): CameraStore {
  let current = initial;
  const listeners = new Set<(t: CameraTransform) => void>();

  return {
    get: () => current,
    set: (next: CameraTransform) => {
      current = next;
      for (const listener of listeners) {
        listener(current);
      }
    },
    subscribe: (listener: (t: CameraTransform) => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/**
 * Quantizes view scale into 3 stable tiers with hysteresis so unfolded pin
 * fan-out radius adapts cleanly without re-rendering React during wheel zoom.
 */
export function quantizeSpreadTier(scale: number, prevTier?: number): number {
  if (prevTier === 0.5) {
    if (scale < 0.6) return 0.5;
    return scale < 0.82 ? 0.72 : 1;
  }
  if (prevTier === 0.72) {
    if (scale < 0.54) return 0.5;
    if (scale < 0.84) return 0.72;
    return 1;
  }
  if (prevTier === 1) {
    if (scale >= 0.78) return 1;
    return scale < 0.56 ? 0.5 : 0.72;
  }
  if (scale < 0.57) return 0.5;
  if (scale < 0.81) return 0.72;
  return 1;
}

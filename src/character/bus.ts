/**
 * Shared, mutable state between the React UI and the 3D character.
 * The UI writes; the render loop reads every frame. No re-renders involved.
 */
export const aria = {
  /** a screen point (client px) the character should look at instead of the cursor */
  focus: null as { x: number; y: number } | null,
  /** 0 neutral, 1 delighted (wide smile, raised brows) */
  joy: 0,
  /** set to performance.now() to trigger a nod */
  nodAt: -Infinity,
  /** set to performance.now() to trigger a wink */
  winkAt: -Infinity,
}

/** How far the character has got loading, 0 to 1. It drives the loading screen in index.html. */
export const loading = {
  progress: 0,
  listeners: new Set<(p: number) => void>(),
  set(p: number) {
    this.progress = Math.max(this.progress, Math.min(1, p))
    this.listeners.forEach((f) => f(this.progress))
    ;(window as { __loaderProgress?: (p: number) => void }).__loaderProgress?.(this.progress)
  },
}

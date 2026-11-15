import { useLayoutEffect, useState } from 'react'

// Palettes are defined in src/index.css (data-palette selectors)
export const PALETTES = ['forest', 'blush', 'cobalt'] as const
export type Palette = (typeof PALETTES)[number]

export const PALETTE_LABELS: Record<Palette, string> = {
  forest: 'Forest',
  blush: 'Blush',
  cobalt: 'Cobalt',
}

// Roll once per page load. Deliberately module-level (not inside the hook or a
// component body) so React StrictMode's double render/mount cannot re-roll and
// cause a visible palette switch. StrictMode-safe and SSR-safe (no DOM access).
const INITIAL_PALETTE: Palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]

/**
 * Owns the active color palette. Starts with a random palette per page load,
 * applies it to <html data-palette>, and exposes a setter for the UI picker.
 */
export default function usePalette() {
  const [palette, setPalette] = useState<Palette>(INITIAL_PALETTE)

  // Apply before paint so the first painted frame already uses the palette
  useLayoutEffect(() => {
    document.documentElement.dataset.palette = palette
  }, [palette])

  return { palette, setPalette }
}

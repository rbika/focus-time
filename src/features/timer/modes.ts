import type { TimerMode } from '@/lib/tauri'

// Icons live in mode-switch.tsx (MODE_ICON) so this module stays free of
// React imports and loads under `node --test`.

/** Engine modes in cycle order (the mode switch and ⌘1 both follow it). */
export const MODES: readonly TimerMode[] = ['timer', 'stopwatch', 'pomodoro']

/** The mode after `mode`, wrapping from Pomodoro back to Timer. */
export function nextMode(mode: TimerMode): TimerMode {
  const index = MODES.indexOf(mode)
  return MODES[(index + 1) % MODES.length] ?? 'timer'
}

export const MODE_LABEL: Record<TimerMode, string> = {
  timer: 'Timer',
  stopwatch: 'Stopwatch',
  pomodoro: 'Pomodoro',
}

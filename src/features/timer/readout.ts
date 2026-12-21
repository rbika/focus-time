import type { TimerSnapshot } from '@/lib/tauri'
// Relative `.ts` imports so `node --test` can load this module without the `@/` alias.
import { secsToCompact } from '../../utils/time.ts'
import { phaseLabel } from './pomodoro.ts'

/** The running view's title: `Timer · 1h`, `Stopwatch`, `Focus · 25m`. */
export function runningTitle(
  snapshot: Pick<TimerSnapshot, 'mode' | 'phase' | 'durationSecs'>,
): string {
  if (snapshot.mode === 'stopwatch') return 'Stopwatch'
  const name =
    snapshot.mode === 'pomodoro' ? phaseLabel(snapshot.phase) : 'Timer'
  return `${name} · ${secsToCompact(snapshot.durationSecs)}`
}

export type ClockKind = 'started' | 'ends'

const CLOCK_PREFIX: Record<ClockKind, string> = {
  started: 'Started',
  ends: 'Ends',
}

const CLOCK_PLACEHOLDER = '--:--'

function localHourMinute(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

/**
 * `Started HH:MM` (start of the running Interval) or `Ends HH:MM` (when the
 * running countdown completes). `--:--` unless the engine is running.
 */
export function clockLabel(
  kind: ClockKind,
  snapshot: Pick<
    TimerSnapshot,
    'status' | 'intervalElapsedSecs' | 'remainingSecs'
  >,
  now: Date,
  format: (date: Date) => string = localHourMinute,
): string {
  const prefix = CLOCK_PREFIX[kind]
  if (snapshot.status !== 'running') return `${prefix} ${CLOCK_PLACEHOLDER}`
  const offsetSecs =
    kind === 'started' ? -snapshot.intervalElapsedSecs : snapshot.remainingSecs
  return `${prefix} ${format(new Date(now.getTime() + offsetSecs * 1000))}`
}

/**
 * Every widest-case string a clock label can show: the placeholder plus a
 * two-digit morning and evening hour (covers AM/PM and 24-hour clocks), so a
 * slot sized to fit all of them never resizes as the time changes.
 */
export function clockLabelSamples(
  kind: ClockKind,
  format: (date: Date) => string = localHourMinute,
): string[] {
  const prefix = CLOCK_PREFIX[kind]
  return [
    `${prefix} ${CLOCK_PLACEHOLDER}`,
    `${prefix} ${format(new Date(2000, 0, 1, 10, 59))}`,
    `${prefix} ${format(new Date(2000, 0, 1, 22, 59))}`,
  ]
}

export type SessionDotState = 'completed' | 'current' | 'upcoming'

/** One state per Session in the Cycle. A Break has no current Session. */
export function sessionDotStates(
  completed: number,
  total: number,
  isBreak: boolean,
): SessionDotState[] {
  return Array.from({ length: total }, (_, index) => {
    if (index < completed) return 'completed'
    if (index === completed && !isBreak) return 'current'
    return 'upcoming'
  })
}

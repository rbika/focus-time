import { ChevronsUpDown, CircleIcon, Hourglass, Timer } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { MODE_LABEL, nextMode } from '@/features/timer/modes'
import type { TimerMode } from '@/lib/tauri'

type Props = {
  mode: TimerMode
  onChange: (mode: TimerMode) => void
}

export const MODE_ICON: Record<TimerMode, LucideIcon> = {
  timer: Hourglass,
  stopwatch: Timer,
  pomodoro: CircleIcon,
}

/**
 * A ghost button showing the current mode. Each click moves to the next mode,
 * like ⌘1. The ⌃⌄ chevron is the hint that the label is clickable.
 */
export function ModeSwitch({ mode, onChange }: Props) {
  const Icon = MODE_ICON[mode]
  const next = nextMode(mode)
  return (
    <Button
      type="button"
      variant="ghost"
      pressShift={false}
      onClick={() => onChange(next)}
      aria-label={`${MODE_LABEL[mode]} mode. Switch to ${MODE_LABEL[next]}`}
      title="Switch mode · ⌘1"
      className="h-6 gap-1.5 rounded-[7px] px-[9px] text-[13px] font-semibold text-neutral-900 hover:bg-neutral-900/6 active:bg-neutral-900/10 dark:text-neutral-50 dark:hover:bg-white/8 dark:active:bg-white/13"
    >
      <Icon className="size-[13px]" aria-hidden />
      {MODE_LABEL[mode]}
      <ChevronsUpDown className="size-3 opacity-50" aria-hidden />
    </Button>
  )
}

import {
  sessionDotStates,
  type SessionDotState,
} from '@/features/timer/readout'
import { cn } from '@/utils/cn'

type Props = {
  completed: number
  total: number
  isBreak: boolean
}

const DOT_CLASS: Record<SessionDotState, string> = {
  completed: 'bg-neutral-900 dark:bg-neutral-50',
  current:
    'bg-neutral-900 ring-[3px] ring-neutral-200 dark:bg-neutral-50 dark:ring-neutral-700',
  upcoming: 'bg-neutral-200 dark:bg-neutral-700',
}

export function SessionDots({ completed, total, isBreak }: Props) {
  return (
    <ol
      className="flex shrink-0 items-center gap-2"
      aria-label={`${completed} of ${total} Sessions until the long break`}
    >
      {sessionDotStates(completed, total, isBreak).map((state, index) => (
        <li
          key={index}
          className={cn('size-[7px] rounded-full', DOT_CLASS[state])}
          aria-hidden
        />
      ))}
    </ol>
  )
}

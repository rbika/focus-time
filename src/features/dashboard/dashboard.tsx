import { Fragment } from 'react'

import { isTodayLive } from '@/features/dashboard/live-totals'
import { useLiveTotals } from '@/features/dashboard/use-live-totals'
import { useTimerStore } from '@/store/timer-store'
import { secsToSummaryLabel } from '@/utils/time'

function formatTotal(seconds: number | undefined): string {
  if (seconds == null) return ''
  if (seconds === 0) return '–'
  return secsToSummaryLabel(seconds)
}

function Total({
  label,
  seconds,
  live,
}: {
  label: string
  seconds: number | undefined
  live?: boolean
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-neutral-500 dark:text-neutral-400">{label}</span>
      {live ? (
        <span
          className="pulse-dot size-1.5 shrink-0 rounded-full bg-current text-neutral-300 dark:text-neutral-600"
          role="img"
          aria-label="Running"
        />
      ) : null}
      <span className="font-semibold text-neutral-900 tabular-nums dark:text-neutral-50">
        {formatTotal(seconds)}
      </span>
    </span>
  )
}

/** Focused-time totals, shown as the Timer window's footer strip. */
export function Dashboard() {
  const totals = useLiveTotals()
  const todayLive = useTimerStore((s) => isTodayLive(s.snapshot))
  const items = [
    { label: 'Today', seconds: totals?.today, live: todayLive },
    { label: 'Week', seconds: totals?.thisWeek },
    { label: 'Month', seconds: totals?.thisMonth },
  ]

  return (
    <footer className="flex h-12 shrink-0 items-center justify-center gap-4 border-t border-neutral-200 text-[13px] select-none dark:border-neutral-800">
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 ? (
            <span
              className="text-neutral-300 dark:text-neutral-600"
              aria-hidden
            >
              ·
            </span>
          ) : null}
          <Total {...item} />
        </Fragment>
      ))}
    </footer>
  )
}

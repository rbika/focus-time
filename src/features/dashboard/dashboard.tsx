import { Fragment } from 'react'

import { useLiveTotals } from '@/features/dashboard/use-live-totals'
import { secsToSummaryLabel } from '@/utils/time'

function formatTotal(seconds: number | undefined): string {
  if (seconds == null) return ''
  if (seconds === 0) return '–'
  return secsToSummaryLabel(seconds)
}

function Total({
  label,
  seconds,
}: {
  label: string
  seconds: number | undefined
}) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-neutral-500 dark:text-neutral-400">{label}</span>
      <span className="font-semibold text-neutral-900 tabular-nums dark:text-neutral-50">
        {formatTotal(seconds)}
      </span>
    </span>
  )
}

/** Focused-time totals, shown as the Timer window's footer strip. */
export function Dashboard() {
  const totals = useLiveTotals()
  const items = [
    { label: 'Today', seconds: totals?.today },
    { label: 'Week', seconds: totals?.thisWeek },
    { label: 'Month', seconds: totals?.thisMonth },
  ]

  return (
    <footer className="flex h-[34px] shrink-0 items-center justify-center gap-3 border-t border-neutral-200 text-[11px] select-none dark:border-neutral-800">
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

import type { ReactNode } from 'react'

/** Large clock digits; the idle duration input is sized to match this line. */
export const READOUT_CLASS =
  'block text-[40px] leading-none font-light tracking-tight text-neutral-900 tabular-nums dark:text-neutral-50'

export const READOUT_HEIGHT_CLASS = 'h-[48px]'

/**
 * Box for each stacked idle readout (Timer input, Stopwatch and Pomodoro
 * placeholders): full row height with the digits vertically centred, so
 * switching modes or starting never moves them up or down.
 */
export const READOUT_SLOT_CLASS = `flex ${READOUT_HEIGHT_CLASS} items-center`

/** Width of the readout, so the meta row can center under it. */
export const READOUT_WIDTH_CLASS = 'w-[168px]'

/** Classes shared by the secondary actions (Cancel, Skip) in idle and running. */
export const SECONDARY_ACTION_CLASS = 'gap-1.5'

/** Classes for the wide Start / Pause / Resume action. */
export const PRIMARY_ACTION_CLASS = 'w-28 gap-1.5'

/**
 * The fixed layout shared by idle and running: digits and actions on one row,
 * a fixed-height meta row under it. Both states render it identically so the
 * digits and buttons never move when they crossfade.
 */
export function TimerBody({
  readout,
  actions,
  meta,
}: {
  readout: ReactNode
  actions: ReactNode
  meta?: ReactNode
}) {
  return (
    <div className="flex h-full w-full flex-col gap-3.5 px-6 pt-3.5">
      <div
        className={`flex ${READOUT_HEIGHT_CLASS} items-center justify-between gap-4`}
      >
        <div className="min-w-0">{readout}</div>
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      </div>
      <div className="flex h-[18px] items-center">{meta}</div>
    </div>
  )
}

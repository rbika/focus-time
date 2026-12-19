import type { ReactNode } from 'react'

/** Large clock digits; the idle duration input is sized to match this line. */
export const READOUT_CLASS =
  'block text-[68px] leading-none font-light tracking-tight text-neutral-900 tabular-nums dark:text-neutral-50'

export const READOUT_HEIGHT_CLASS = 'h-[68px]'

/** Width of the readout, so the meta row can center under it. */
export const READOUT_WIDTH_CLASS = 'w-[284px]'

/** Classes shared by the square secondary action (Cancel, Skip). */
export const SECONDARY_ACTION_CLASS = 'h-[52px] min-w-[52px] rounded-xl px-4'

/** Classes for the wide Start / Pause / Resume action. */
export const PRIMARY_ACTION_CLASS =
  'h-[52px] w-[148px] gap-2.5 rounded-xl text-base font-semibold'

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
    <div className="flex h-full w-full flex-col justify-center gap-2.5 px-8">
      <div
        className={`flex ${READOUT_HEIGHT_CLASS} items-center justify-between gap-6`}
      >
        <div className="min-w-0">{readout}</div>
        <div className="flex shrink-0 items-center gap-2.5">{actions}</div>
      </div>
      <div className="flex h-[26px] items-center">{meta}</div>
    </div>
  )
}

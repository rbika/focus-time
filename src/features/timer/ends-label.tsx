import { useMemo } from 'react'

import { BellIcon } from 'lucide-react'

import { clockLabelSamples } from '@/features/timer/readout'

type Props = {
  label: string
}

/**
 * `Ends HH:MM` in a slot as wide as the widest label the locale can show, so
 * the progress bar beside it keeps its width through pause, resume and every
 * minute. Invisible copies of the widest labels share one grid cell with the
 * real one; the visible label is right-aligned in that cell.
 */
export function EndsLabel({ label }: Props) {
  const samples = useMemo(() => clockLabelSamples('ends'), [])

  return (
    <span className="grid shrink-0">
      {samples.map((sample) => (
        <Content key={sample} text={sample} className="invisible" hidden />
      ))}
      <Content text={label} className="justify-self-end" />
    </span>
  )
}

function Content({
  text,
  className,
  hidden = false,
}: {
  text: string
  className: string
  hidden?: boolean
}) {
  return (
    <span
      aria-hidden={hidden || undefined}
      className={`col-start-1 row-start-1 flex items-center gap-1 whitespace-nowrap ${className}`}
    >
      <BellIcon className="size-[1em]" aria-hidden />
      {text}
    </span>
  )
}

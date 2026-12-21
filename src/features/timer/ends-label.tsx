import { useMemo } from 'react'

import { BellIcon } from 'lucide-react'

import { clockLabelSamples } from '@/features/timer/readout'
import { cn } from '@/utils/cn'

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
    <span className="grid shrink-0 tabular-nums">
      {samples.map((sample) => (
        <BellLine key={sample} text={sample} ghost />
      ))}
      <BellLine text={label} />
    </span>
  )
}

type BellLineProps = {
  text: string
  /** Sizes the slot without being seen or read aloud. */
  ghost?: boolean
}

function BellLine({ text, ghost = false }: BellLineProps) {
  return (
    <span
      aria-hidden={ghost || undefined}
      className={cn(
        'col-start-1 row-start-1 flex items-center gap-1 whitespace-nowrap',
        ghost ? 'invisible' : 'justify-self-end',
      )}
    >
      <BellIcon className="size-[1em]" aria-hidden />
      {text}
    </span>
  )
}

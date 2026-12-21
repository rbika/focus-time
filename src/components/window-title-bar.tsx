import type { ReactNode } from 'react'

import { BoltIcon, List } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

type Size = 'default' | 'large'

const BAR_CLASS: Record<Size, string> = {
  default: 'h-8',
  // A taller row for the main window's mode switch. The traffic lights keep
  // their regular position, so the icons align with them, not the row.
  large: 'h-[38px]',
}

const ICON_BUTTON_CLASS =
  'absolute rounded-xl p-0 opacity-60 transition-opacity hover:bg-transparent hover:opacity-100 dark:hover:bg-transparent'

const ENTRIES_BUTTON_CLASS: Record<Size, string> = {
  default: 'right-7.5 h-7 w-7',
  large: 'top-0 right-7.5 h-7 w-7',
}

const SETTINGS_BUTTON_CLASS: Record<Size, string> = {
  default: 'right-0.5 h-7 w-7',
  large: 'top-0 right-0.5 h-7 w-7',
}

const ICON_CLASS: Record<Size, string> = {
  default: 'h-3.5 w-3.5',
  large: 'h-3.5 w-3.5',
}

export function WindowTitleBar({
  title,
  children,
  size = 'default',
  onOpenEntries,
  onOpenSettings,
}: {
  title?: string
  /** Centered content shown instead of `title`. */
  children?: ReactNode
  size?: Size
  onOpenEntries?: () => void
  onOpenSettings?: () => void
}) {
  return (
    <div
      data-tauri-drag-region
      className={cn(
        'relative flex shrink-0 items-center justify-center',
        BAR_CLASS[size],
      )}
    >
      {children ?? (
        <span
          data-tauri-drag-region
          className="text-[13px] font-semibold text-neutral-900 select-none dark:text-neutral-50"
        >
          {title}
        </span>
      )}
      {onOpenEntries && (
        <Button
          type="button"
          variant="ghost"
          pressShift={false}
          onClick={onOpenEntries}
          aria-label="Open entries"
          title="Entries"
          className={cn(ICON_BUTTON_CLASS, ENTRIES_BUTTON_CLASS[size])}
        >
          <List className={ICON_CLASS[size]} aria-hidden />
        </Button>
      )}
      {onOpenSettings && (
        <Button
          type="button"
          variant="ghost"
          pressShift={false}
          onClick={onOpenSettings}
          aria-label="Open settings"
          title="Settings"
          className={cn(ICON_BUTTON_CLASS, SETTINGS_BUTTON_CLASS[size])}
        >
          <BoltIcon className={ICON_CLASS[size]} aria-hidden />
        </Button>
      )}
    </div>
  )
}

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { TimerMode } from '@/lib/tauri'

type Props = {
  mode: TimerMode
  onChange: (mode: TimerMode) => void
}

export const MODES: readonly TimerMode[] = ['timer', 'stopwatch', 'pomodoro']

export function ModeSwitch({ mode, onChange }: Props) {
  return (
    <Tabs
      value={mode}
      onValueChange={(value) => {
        if (value === mode) return
        if (MODES.includes(value as TimerMode)) onChange(value as TimerMode)
      }}
      className="shrink-0 gap-0"
    >
      <TabsList className="shrink-0 rounded-[10px]">
        <TabsTrigger
          value="timer"
          className="w-[84px] rounded-[7px] text-[13px]"
        >
          Timer
        </TabsTrigger>
        <TabsTrigger
          value="stopwatch"
          className="w-[84px] rounded-[7px] text-[13px]"
        >
          Stopwatch
        </TabsTrigger>
        <TabsTrigger
          value="pomodoro"
          className="w-[84px] rounded-[7px] text-[13px]"
        >
          Pomodoro
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

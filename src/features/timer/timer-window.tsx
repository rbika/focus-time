import { useEffect } from 'react'

import { Dashboard } from '@/features/dashboard/dashboard'
import { nextMode } from '@/features/timer/modes'
import { TimerView } from '@/features/timer/timer-view'
import { useTimerStore } from '@/store/timer-store'

export function TimerWindow() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
        return
      }
      if (event.key !== '1') return
      event.preventDefault()
      const snapshot = useTimerStore.getState().snapshot
      if (
        snapshot == null ||
        snapshot.waiting ||
        (snapshot.status !== 'idle' && snapshot.status !== 'completed')
      ) {
        return
      }
      void useTimerStore.getState().actions.setMode(nextMode(snapshot.mode))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="min-h-0 flex-1">
        <TimerView />
      </div>
      <Dashboard />
    </div>
  )
}

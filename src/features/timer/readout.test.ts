import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  clockLabel,
  clockLabelSamples,
  runningTitle,
  sessionDotStates,
} from './readout.ts'

describe('runningTitle', () => {
  it('names a Timer with its duration', () => {
    assert.equal(
      runningTitle({ mode: 'timer', phase: null, durationSecs: 3600 }),
      'Timer · 1h',
    )
  })

  it('names a Stopwatch without a duration', () => {
    assert.equal(
      runningTitle({ mode: 'stopwatch', phase: null, durationSecs: 0 }),
      'Stopwatch',
    )
  })

  it('calls a Pomodoro Session "Focus"', () => {
    assert.equal(
      runningTitle({ mode: 'pomodoro', phase: 'session', durationSecs: 1500 }),
      'Focus · 25m',
    )
  })

  it('names each Break', () => {
    assert.equal(
      runningTitle({
        mode: 'pomodoro',
        phase: 'shortBreak',
        durationSecs: 300,
      }),
      'Short break · 5m',
    )
    assert.equal(
      runningTitle({ mode: 'pomodoro', phase: 'longBreak', durationSecs: 900 }),
      'Long break · 15m',
    )
  })
})

describe('clockLabel', () => {
  const now = new Date('2026-12-19T17:40:00Z')
  const hhmm = (date: Date) => date.toISOString().slice(11, 16)

  it('shows when the running Stopwatch Interval started', () => {
    const snapshot = {
      status: 'running',
      intervalElapsedSecs: 480,
      remainingSecs: 0,
    } as const
    assert.equal(clockLabel('started', snapshot, now, hhmm), 'Started 17:32')
  })

  it('shows when a running countdown ends', () => {
    const snapshot = {
      status: 'running',
      intervalElapsedSecs: 39,
      remainingSecs: 960,
    } as const
    assert.equal(clockLabel('ends', snapshot, now, hhmm), 'Ends 17:56')
  })

  it('has no time unless running', () => {
    for (const status of ['paused', 'idle', 'completed'] as const) {
      const snapshot = { status, intervalElapsedSecs: 0, remainingSecs: 960 }
      assert.equal(clockLabel('started', snapshot, now, hhmm), 'Started --:--')
      assert.equal(clockLabel('ends', snapshot, now, hhmm), 'Ends --:--')
    }
  })
})

describe('clockLabelSamples', () => {
  const hhmm = (date: Date) =>
    `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`

  it('covers the placeholder and a morning and evening time', () => {
    assert.deepEqual(clockLabelSamples('ends', hhmm), [
      'Ends --:--',
      'Ends 10:59',
      'Ends 22:59',
    ])
  })
})

describe('sessionDotStates', () => {
  it('marks the Session in progress as current', () => {
    assert.deepEqual(sessionDotStates(1, 4, false), [
      'completed',
      'current',
      'upcoming',
      'upcoming',
    ])
  })

  it('starts a Cycle on the first dot', () => {
    assert.deepEqual(sessionDotStates(0, 3, false), [
      'current',
      'upcoming',
      'upcoming',
    ])
  })

  it('has no current Session during a Break', () => {
    assert.deepEqual(sessionDotStates(2, 4, true), [
      'completed',
      'completed',
      'upcoming',
      'upcoming',
    ])
    assert.deepEqual(sessionDotStates(4, 4, true), [
      'completed',
      'completed',
      'completed',
      'completed',
    ])
  })
})

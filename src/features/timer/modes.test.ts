import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { nextMode } from './modes.ts'

describe('nextMode', () => {
  it('cycles Timer → Stopwatch → Pomodoro and wraps back to Timer', () => {
    assert.equal(nextMode('timer'), 'stopwatch')
    assert.equal(nextMode('stopwatch'), 'pomodoro')
    assert.equal(nextMode('pomodoro'), 'timer')
  })
})

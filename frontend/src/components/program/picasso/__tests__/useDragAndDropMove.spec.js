import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropMove } from '../useDragAndDropMove.js'

const time = { year: 2026, month: 1, day: 1, hour: 10, minute: 0 }

function createMove() {
  return useDragAndDropMove(
    ref(true),
    5,
    vi.fn(),
    ref(new Date(2026, 0, 1, 0).getTime()),
    ref(new Date(2026, 0, 2, 0).getTime())
  )
}

function startMove(target) {
  const move = createMove()
  const entry = {
    startTimestamp: new Date(2026, 0, 1, 10).getTime(),
    endTimestamp: new Date(2026, 0, 1, 11).getTime(),
    filterMatch: true,
  }

  move.vCalendarListeners.entryMouseDown(
    { button: 0, x: 0, y: 0, pointerId: 1, target },
    { event: entry, timed: true }
  )
  move.vCalendarListeners.timeMouseDown({ button: 0 }, time)

  return { move, entry }
}

describe('useDragAndDropMove', () => {
  it('initializes a drag from an uncaptured target', () => {
    const releasePointerCapture = vi.fn(() => {
      throw new Error('uncaptured target')
    })
    const { move, entry } = startMove({
      hasPointerCapture: () => false,
      releasePointerCapture,
    })

    expect(() =>
      move.vCalendarListeners.timeMouseMove({ x: 10, y: 0 }, { ...time, hour: 11 })
    ).not.toThrow()
    expect(entry.isMoving).toBe(true)
    expect(releasePointerCapture).not.toHaveBeenCalled()
  })

  it('releases pointer capture once when the target owns it', () => {
    const releasePointerCapture = vi.fn()
    const { move } = startMove({
      hasPointerCapture: () => true,
      releasePointerCapture,
    })

    expect(releasePointerCapture).toHaveBeenCalledOnce()
    expect(releasePointerCapture).toHaveBeenCalledWith(1)

    move.vCalendarListeners.timeMouseUp()
    expect(releasePointerCapture).toHaveBeenCalledOnce()
  })
})

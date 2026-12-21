import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropMove } from '../useDragAndDropMove.js'

describe('useDragAndDropMove', () => {
  it('does not release pointer capture when the event target does not own it', () => {
    const target = {
      hasPointerCapture: vi.fn().mockReturnValue(false),
      releasePointerCapture: vi.fn(),
    }
    const { vCalendarListeners } = useDragAndDropMove(
      ref(true),
      5,
      vi.fn(),
      ref(0),
      ref(Number.MAX_SAFE_INTEGER)
    )

    expect(() =>
      vCalendarListeners.entryMouseDown(
        { button: 0, x: 0, y: 0, target, pointerId: 1 },
        { event: { filterMatch: true }, timed: true }
      )
    ).not.toThrow()
    expect(target.hasPointerCapture).toHaveBeenCalledWith(1)
    expect(target.releasePointerCapture).not.toHaveBeenCalled()
  })

  it('releases pointer capture when the event target owns it', () => {
    const target = {
      hasPointerCapture: vi.fn().mockReturnValue(true),
      releasePointerCapture: vi.fn(),
    }
    const update = vi.fn()
    const event = {
      filterMatch: true,
      startTimestamp: new Date(2024, 0, 1, 10, 0).getTime(),
      endTimestamp: new Date(2024, 0, 1, 11, 0).getTime(),
    }
    const { vCalendarListeners } = useDragAndDropMove(
      ref(true),
      5,
      update,
      ref(0),
      ref(Number.MAX_SAFE_INTEGER)
    )

    vCalendarListeners.entryMouseDown(
      { button: 0, x: 10, y: 10, target, pointerId: 7 },
      { event, timed: true }
    )

    expect(target.hasPointerCapture).toHaveBeenCalledTimes(1)
    expect(target.hasPointerCapture).toHaveBeenCalledWith(7)
    expect(target.releasePointerCapture).toHaveBeenCalledTimes(1)
    expect(target.releasePointerCapture).toHaveBeenCalledWith(7)

    vCalendarListeners.timeMouseDown(
      { button: 0 },
      { year: 2024, month: 1, day: 1, hour: 10, minute: 0 }
    )
    vCalendarListeners.timeMouseMove(
      { x: 16, y: 10 },
      { year: 2024, month: 1, day: 1, hour: 10, minute: 0 }
    )
    vCalendarListeners.timeMouseUp()

    expect(update).toHaveBeenCalledTimes(1)
    expect(update).toHaveBeenCalledWith(event, event.startTimestamp, event.endTimestamp)
  })
})

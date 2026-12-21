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
})

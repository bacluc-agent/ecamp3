import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropMove } from '../useDragAndDropMove.js'

const createMove = () =>
  useDragAndDropMove(ref(true), 5, vi.fn(), ref(0), ref(Number.MAX_SAFE_INTEGER))

const createEvent = (target) => ({
  button: 0,
  pointerId: 1,
  target,
  x: 0,
  y: 0,
})

describe('useDragAndDropMove', () => {
  it('does not throw when the pointer is not captured', () => {
    const { vCalendarListeners } = createMove()
    const target = {
      hasPointerCapture: vi.fn(() => false),
      releasePointerCapture: vi.fn(),
    }

    expect(() =>
      vCalendarListeners.entryMouseDown(createEvent(target), {
        event: { filterMatch: true },
        timed: true,
      })
    ).not.toThrow()
    expect(target.releasePointerCapture).not.toHaveBeenCalled()
  })

  it('releases an owned pointer capture', () => {
    const { vCalendarListeners } = createMove()
    const target = {
      hasPointerCapture: vi.fn(() => true),
      releasePointerCapture: vi.fn(),
    }

    vCalendarListeners.entryMouseDown(createEvent(target), {
      event: { filterMatch: true },
      timed: true,
    })

    expect(target.releasePointerCapture).toHaveBeenCalledWith(1)
  })
})

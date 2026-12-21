import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropReminder } from '../useDragAndDropReminder.js'

describe('useDragAndDropReminder', () => {
  it('shows reminder after a one-hour move on a locked calendar', () => {
    const showReminder = vi.fn()
    const { vCalendarListeners } = useDragAndDropReminder(ref(false), showReminder)

    vCalendarListeners.timeMouseDown(
      { button: 0, pointerType: 'mouse' },
      { year: 2024, month: 1, day: 1, hour: 10, minute: 0 }
    )
    vCalendarListeners.timeMouseMove(
      {},
      { year: 2024, month: 1, day: 1, hour: 11, minute: 0 }
    )

    expect(showReminder).toHaveBeenCalledTimes(1)
    expect(showReminder).toHaveBeenCalledWith(false)
  })

  it('does not show reminder after pointer leaves a locked calendar', () => {
    const showReminder = vi.fn()
    const { vCalendarListeners, nativeMouseLeave } = useDragAndDropReminder(
      ref(false),
      showReminder
    )

    vCalendarListeners.timeMouseDown(
      { button: 0, pointerType: 'mouse' },
      { year: 2024, month: 1, day: 1, hour: 10, minute: 0 }
    )
    nativeMouseLeave()
    vCalendarListeners.timeMouseMove(
      {},
      { year: 2024, month: 1, day: 1, hour: 11, minute: 0 }
    )

    expect(showReminder).not.toHaveBeenCalled()
  })
})

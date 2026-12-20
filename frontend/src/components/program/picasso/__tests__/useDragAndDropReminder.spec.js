import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropReminder } from '../useDragAndDropReminder.js'

const time = (hour) => ({
  year: 2024,
  month: 1,
  day: 1,
  hour,
  minute: 0,
})

describe('useDragAndDropReminder', () => {
  it('clears a pending reminder when the pointer leaves', () => {
    const showReminder = vi.fn()
    const { vCalendarListeners, nativeMouseLeave } = useDragAndDropReminder(
      ref(false),
      showReminder
    )

    vCalendarListeners.timeMouseDown({ button: 0, pointerType: 'mouse' }, time(8))
    nativeMouseLeave()
    vCalendarListeners.timeMouseMove({}, time(10))

    expect(showReminder).not.toHaveBeenCalled()
  })
})

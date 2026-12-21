import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useDragAndDropReminder } from '../useDragAndDropReminder.js'

const time = { year: 2026, month: 1, day: 1, hour: 10, minute: 0 }

describe('useDragAndDropReminder', () => {
  it('clears reminder state on native mouse leave', () => {
    const showReminder = vi.fn()
    const reminder = useDragAndDropReminder(ref(false), showReminder)

    reminder.vCalendarListeners.timeMouseDown({ button: 0, pointerType: 'mouse' }, time)
    reminder.vCalendarListeners.timeMouseMove({}, { ...time, hour: 11 })
    expect(showReminder).toHaveBeenCalledOnce()

    reminder.vCalendarListeners.timeMouseDown({ button: 0, pointerType: 'mouse' }, time)
    reminder.nativeMouseLeave()
    reminder.vCalendarListeners.timeMouseMove({}, { ...time, hour: 11 })

    expect(showReminder).toHaveBeenCalledOnce()
  })
})

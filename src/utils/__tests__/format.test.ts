import { describe, expect, it, setSystemTime } from "bun:test"
import { addDays, subDays } from "date-fns"
import { formatAbsoluteDate, formatRelativeDate } from "../format"

describe("formatAbsoluteDate", () => {
  it("preserves the calendar day of a date-only string", () => {
    expect(formatAbsoluteDate("2026-09-30")).toBe("September 30, 2026")
  })

  it("uses the UTC day for timestamps and dates near midnight", () => {
    const start = Date.parse("2026-09-30T00:01:00Z")
    const end = new Date("2026-09-30T23:59:00Z")

    expect(formatAbsoluteDate(start)).toBe("September 30, 2026")
    expect(formatAbsoluteDate(end)).toBe("September 30, 2026")
  })
})

describe("formatRelativeDate", () => {
  const now = new Date()
  const tomorrow = addDays(now, 1)
  const yesterday = subDays(now, 1)
  const nextWeek = addDays(now, 7)
  const pastWeek = subDays(now, 7)

  it("formats dates relatively", () => {
    expect(formatRelativeDate(now)).toBe("Now")
    expect(formatRelativeDate(tomorrow)).toBeOneOf(["In 1 day", "In 24 hours"])
    expect(formatRelativeDate(yesterday)).toBeOneOf([
      "1 day ago",
      "24 hours ago"
    ])
    expect(formatRelativeDate(nextWeek)).toMatch(/In \d+ days/)
    expect(formatRelativeDate(pastWeek)).toMatch(/\d+ days ago/)
  })

  it.each([
    [
      "today",
      "simplifyToday",
      "Today",
      now,
      [tomorrow, yesterday, nextWeek, pastWeek]
    ],
    [
      "tomorrow",
      "simplifyTomorrow",
      "Tomorrow",
      tomorrow,
      [now, yesterday, nextWeek, pastWeek]
    ],
    [
      "yesterday",
      "simplifyYesterday",
      "Yesterday",
      yesterday,
      [now, tomorrow, nextWeek, pastWeek]
    ]
  ])(
    "supports simplifying dates from %s",
    (_, option, expected, date, otherDates) => {
      expect(formatRelativeDate(date, { [option]: true })).toBe(expected)

      for (const otherDate of otherDates) {
        expect(formatRelativeDate(otherDate, { [option]: true })).not.toBe(
          expected
        )
      }
    }
  )

  it("formats date-only strings relative to the current calendar day", () => {
    setSystemTime(new Date(1996, 9, 14, 23, 30))
    try {
      expect(formatRelativeDate("1996-10-14", { simplifyToday: true })).toBe(
        "Today"
      )
      expect(
        formatRelativeDate("1996-10-13", { simplifyYesterday: true })
      ).toBe("Yesterday")
      expect(formatRelativeDate("1996-10-12")).toBe("2 days ago")
    } finally {
      setSystemTime()
    }
  })
})

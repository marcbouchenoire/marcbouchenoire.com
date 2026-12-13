import {
  formatDistanceStrict,
  isSameMinute,
  isToday,
  isTomorrow,
  isYesterday,
  parseISO,
  startOfToday
} from "date-fns"
import { capitalize } from "./capitalize"

const absoluteDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC"
})

export function formatAbsoluteDate(date: Date | number | string): string {
  return absoluteDateFormatter.format(
    typeof date === "string" ? new Date(date) : date
  )
}

export interface FormatRelativeDateOptions {
  /**
   * Whether to simplify a date from today as "Today".
   */
  simplifyToday?: boolean

  /**
   * Whether to simplify a date from tomorrow as "Tomorrow".
   */
  simplifyTomorrow?: boolean

  /**
   * Whether to simplify a date from yesterday as "Yesterday".
   */
  simplifyYesterday?: boolean
}

/**
 * Format a date relatively.
 *
 * @param date - The date to format.
 * @param [options] - A set of options.
 * @param [options.simplifyToday] - Whether to simplify a date from today as "Today".
 * @param [options.simplifyTomorrow] - Whether to simplify a date from tomorrow as "Tomorrow".
 * @param [options.simplifyYesterday] - Whether to simplify a date from yesterday as "Yesterday".
 */
export function formatRelativeDate(
  date: Date | string,
  {
    simplifyToday,
    simplifyTomorrow,
    simplifyYesterday
  }: FormatRelativeDateOptions = {}
) {
  const parsedDate = typeof date === "string" ? parseISO(date) : date
  const now = typeof date === "string" ? startOfToday() : new Date()

  if (simplifyToday && isToday(parsedDate)) {
    return "Today"
  }

  if (simplifyTomorrow && isTomorrow(parsedDate)) {
    return "Tomorrow"
  }

  if (simplifyYesterday && isYesterday(parsedDate)) {
    return "Yesterday"
  }

  if (isSameMinute(parsedDate, now)) {
    return "Now"
  }

  return capitalize(formatDistanceStrict(parsedDate, now, { addSuffix: true }))
}

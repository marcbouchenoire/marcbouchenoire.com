"use client"

import type { ComponentProps } from "react"
import {
  type FormatRelativeDateOptions,
  formatRelativeDate
} from "src/utils/format-relative-date"
import { useMounted } from "src/utils/use-mounted"

const initialDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC"
})

interface RelativeDateProps
  extends ComponentProps<"time">,
    FormatRelativeDateOptions {
  /**
   * The date to display.
   */
  date: Date | string
}

/**
 * Display a relative date.
 *
 * @param props - A set of `time` props.
 * @param props.date - The date to display.
 * @param [props.simplifyToday] - Whether to simplify a date from today as "Today".
 * @param [props.simplifyTomorrow] - Whether to simplify a date from tomorrow as "Tomorrow".
 * @param [props.simplifyYesterday] - Whether to simplify a date from yesterday as "Yesterday".
 */
export function RelativeDate({
  date,
  simplifyToday,
  simplifyTomorrow,
  simplifyYesterday,
  ...props
}: RelativeDateProps) {
  const isMounted = useMounted()
  const dateTime = typeof date === "string" ? date : date.toISOString()

  return (
    <time {...props} dateTime={dateTime}>
      {isMounted
        ? formatRelativeDate(date, {
            simplifyToday,
            simplifyTomorrow,
            simplifyYesterday
          })
        : initialDateFormatter.format(new Date(date))}
    </time>
  )
}

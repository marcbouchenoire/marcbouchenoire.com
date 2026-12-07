"use client"

import { clsx } from "clsx"
import Image from "next/image"
import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"
import portrait from "public/portrait.jpg"
import type { ComponentProps } from "react"
import { capitalize } from "src/utils/capitalize"
import { InternetTime } from "../components/InternetTime"
import { ThemeToggle } from "../components/ThemeToggle"
import styles from "./Header.module.css"

function Breadcrumbs({ segment }: { segment: string }) {
  const formattedSegment = segment.startsWith("/") ? null : capitalize(segment)

  return (
    <span className="flex items-center leading-none whitespace-pre text-gray-700 dark:text-gray-100">
      <Link
        aria-label="Return to home page"
        className="link -mr-0.5 -ml-1 inline-flex items-center gap-2.5 py-1 pr-0.5 pl-1"
        href="/"
      >
        <Image
          alt="Marc Bouchenoire"
          className={clsx(
            styles.portraitShadow,
            "highlight relative inline-block h-4 w-4 flex-none overflow-hidden rounded-full bg-white ring-offset-2 select-none"
          )}
          height="20"
          priority
          src={portrait}
          width="20"
        />
        <span>Marc Bouchenoire</span>
      </Link>{" "}
      {formattedSegment && (
        <>
          <svg
            className="mx-1.5"
            height="20"
            role="presentation"
            width="10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M7.275 2.038a1 1 0 0 1 .687 1.237l-4 14a1 1 0 1 1-1.924-.55l4-14a1 1 0 0 1 1.237-.687Z"
              fill="currentColor"
              fillOpacity={0.3}
              fillRule="evenodd"
            />
          </svg>
          <span className="font-medium">{formattedSegment}</span>
        </>
      )}
    </span>
  )
}
/**
 * A header section.
 *
 * @param props - A set of `header` props.
 * @param [props.className] - A list of one or more classes.
 */
export function Header({ className, ...props }: ComponentProps<"header">) {
  const segment = useSelectedLayoutSegment()

  return (
    <header className={clsx(className, "pt-6 lg:pt-8")} {...props}>
      <div className="flex items-center justify-between text-gray-700 dark:text-gray-100">
        {segment === null ? (
          <InternetTime />
        ) : (
          <Breadcrumbs segment={segment} />
        )}
        <ThemeToggle />
      </div>
    </header>
  )
}

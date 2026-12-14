"use client"

import { PreviewCard } from "@base-ui/react/preview-card"
import { clsx } from "clsx"
import Image from "next/image"
import portrait from "public/portrait.jpg"
import type { ComponentProps } from "react"
import { METADATA } from "src/metadata"
import { TWEETS, type Tweet } from "../data/tweets"
import styles from "./TweetPreview.module.css"

interface TweetPreviewLinkProps extends ComponentProps<"a"> {
  /**
   * Which tweet to link to and preview.
   */
  tweet: keyof typeof TWEETS
}

/**
 * A link that previews a tweet on hover or focus.
 *
 * @param props - A set of `a` props.
 * @param props.tweet - Which tweet to link to and preview.
 * @param [props.className] - A list of one or more classes.
 */
export function TweetPreviewLink({
  tweet: tweetName,
  className,
  ...props
}: TweetPreviewLinkProps) {
  const tweet = TWEETS[tweetName]

  return (
    <PreviewCard.Trigger
      className={clsx(className, "decoration-wavy")}
      closeDelay={100}
      delay={100}
      href={`https://x.com/marcbouchenoire/status/${tweet.id}`}
      payload={tweet}
      rel="noreferrer"
      target="_blank"
      {...props}
    />
  )
}

/**
 * A tweet preview card.
 *
 * @param props - A set of `div` props.
 */
export function TweetPreviewRoot(props: ComponentProps<"div">) {
  return (
    <PreviewCard.Root<Tweet>>
      {({ payload: tweet }) => (
        <>
          <div {...props} />
          <PreviewCard.Portal aria-hidden>
            <PreviewCard.Positioner
              className="z-50 data-anchor-hidden:invisible"
              collisionAvoidance={{ side: "none", align: "shift" }}
              collisionPadding={12}
              side="top"
              sideOffset={10}
            >
              <PreviewCard.Popup
                className={clsx(
                  styles.popup,
                  "highlight dark:highlight-invert shadow-floaty dark:bg-gray-850 squircle-3xl relative flex w-84 max-w-(--available-width) flex-col gap-3 bg-white p-3.5 text-gray-900 dark:text-gray-50"
                )}
              >
                {tweet ? (
                  <>
                    <div
                      className={clsx(
                        styles.header,
                        "flex items-baseline gap-2.5"
                      )}
                    >
                      <Image
                        alt=""
                        className="size-7.5 self-center rounded-full"
                        src={portrait}
                        width="30"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm leading-tight font-semibold">
                          {METADATA.name}
                        </p>
                        <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                          {METADATA.twitter}
                        </p>
                      </div>
                      <span className="ml-auto shrink-0 text-xs leading-5 text-gray-500 dark:text-gray-400">
                        {tweet.date}
                      </span>
                    </div>
                    <p className="shrink-0 text-[0.8125rem] leading-snug text-pretty whitespace-pre-line">
                      {tweet.text}
                    </p>
                    <div className="highlight dark:highlight-invert relative aspect-8/5 min-h-0 w-full overflow-hidden rounded-lg">
                      <video
                        autoPlay
                        className="size-full object-cover"
                        key={tweet.id}
                        loop
                        muted
                        playsInline
                        poster={`/work/tweets/${tweet.id}.webp`}
                        src={`/work/tweets/${tweet.id}.mp4`}
                        tabIndex={-1}
                      />
                    </div>
                  </>
                ) : null}
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </>
      )}
    </PreviewCard.Root>
  )
}

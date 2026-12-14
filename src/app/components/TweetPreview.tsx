"use client"

import { PreviewCard } from "@base-ui/react/preview-card"
import { clsx } from "clsx"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useIsPresent
} from "motion/react"
import Image from "next/image"
import portrait from "public/portrait.jpg"
import { type ComponentProps, Fragment, useRef } from "react"
import { METADATA } from "src/metadata"
import { TWEETS, type Tweet } from "../data/tweets"
import styles from "./TweetPreview.module.css"

const PROFILE_URL = `https://x.com/${METADATA.twitter.slice(1)}`
const TWEET_URL = (tweet: Tweet) => `${PROFILE_URL}/status/${tweet.id}`

interface TweetPreviewLinkProps extends ComponentProps<"a"> {
  /**
   * Which tweet to link to and preview.
   */
  tweet: keyof typeof TWEETS
}

/**
 * A link that previews a tweet on mouse hover. Keyboard focus also opens
 * the preview when the primary input supports hover.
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
      closeDelay={200}
      delay={100}
      href={TWEET_URL(tweet)}
      payload={tweet}
      rel="noreferrer"
      target="_blank"
      {...props}
    />
  )
}

function TweetText({ tweet }: { tweet: Tweet }) {
  const isPresent = useIsPresent()

  return (
    <motion.p
      animate={{ opacity: 1 }}
      className={clsx(
        "text-[0.8125rem] leading-snug text-pretty whitespace-pre-line",
        !isPresent && "absolute inset-x-0 top-0"
      )}
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
    >
      {tweet.text}
    </motion.p>
  )
}

function TweetPreview({ tweet }: { tweet: Tweet }) {
  return (
    <MotionConfig
      transition={{
        layout: { type: "spring", duration: 0.3, bounce: 0 },
        opacity: { duration: 0.15 }
      }}
    >
      <PreviewCard.Popup
        className={styles.popup}
        render={(props, { transitionStatus }) => {
          const animateLayout = transitionStatus !== "starting"
          const layout = animateLayout && "position"

          return (
            <div {...props}>
              <motion.div
                className="highlight dark:highlight-invert shadow-floaty dark:bg-gray-850 squircle-3xl relative flex w-84 max-w-(--available-width) flex-col gap-3 bg-white p-3.5 text-gray-900 dark:text-gray-50"
                layout={animateLayout}
              >
                <motion.div
                  className="relative flex items-baseline gap-2.5"
                  layout={layout}
                >
                  <a
                    className="group focusable flex min-w-0 items-baseline gap-2.5 rounded-xs"
                    href={PROFILE_URL}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Image
                      alt=""
                      className="size-7.5 shrink-0 self-center rounded-full"
                      src={portrait}
                      width="30"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm leading-tight font-semibold group-hover:underline">
                        {METADATA.name}
                      </p>
                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {METADATA.twitter}
                      </p>
                    </div>
                  </a>
                  <span className="ml-auto grid shrink-0 justify-items-end text-xs leading-5 text-gray-500 dark:text-gray-400">
                    <AnimatePresence initial={false}>
                      <motion.span
                        animate={{ opacity: 1 }}
                        className="col-start-1 row-start-1"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        key={tweet.id}
                      >
                        {tweet.date}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </motion.div>
                <motion.div className="relative shrink-0" layout={layout}>
                  <AnimatePresence initial={false}>
                    <TweetText key={tweet.id} tweet={tweet} />
                  </AnimatePresence>
                </motion.div>
                <motion.a
                  aria-label="View post on 𝕏 (formerly Twitter)"
                  className="focusable highlight dark:highlight-invert relative aspect-8/5 min-h-0 w-full overflow-hidden rounded-lg"
                  href={TWEET_URL(tweet)}
                  layout={layout}
                  rel="noreferrer"
                  target="_blank"
                >
                  <AnimatePresence initial={false}>
                    <motion.video
                      animate={{
                        opacity: 1,
                        zIndex: 0,
                        transition: { duration: 0 }
                      }}
                      autoPlay
                      className="absolute inset-0 size-full object-cover"
                      exit={{ opacity: 0, zIndex: 1 }}
                      key={tweet.id}
                      loop
                      muted
                      playsInline
                      poster={`/work/tweets/${tweet.id}.webp`}
                      src={`/work/tweets/${tweet.id}.mp4`}
                      tabIndex={-1}
                    />
                  </AnimatePresence>
                </motion.a>
              </motion.div>
            </div>
          )
        }}
      />
    </MotionConfig>
  )
}

/**
 * A tweet preview card.
 *
 * @param props - A set of `div` props.
 */
export function TweetPreviewRoot({
  onPointerOver,
  ...props
}: ComponentProps<"div">) {
  const isMousePointer = useRef(false)

  return (
    <PreviewCard.Root<Tweet>
      onOpenChange={(open, details) => {
        if (!open) {
          return
        }

        const canPreview =
          details.reason === "trigger-hover"
            ? isMousePointer.current
            : window.matchMedia("(hover: hover)").matches

        if (!canPreview) {
          details.cancel()
        }
      }}
    >
      {({ payload: tweet }) => (
        <Fragment key="content">
          <div
            onPointerOver={(event) => {
              isMousePointer.current = event.pointerType === "mouse"
              onPointerOver?.(event)
            }}
            {...props}
          />
          <PreviewCard.Portal>
            <PreviewCard.Positioner
              className="z-50 data-anchor-hidden:invisible"
              collisionAvoidance={{ side: "none", align: "shift" }}
              collisionPadding={12}
              side="top"
              sideOffset={10}
            >
              {tweet ? <TweetPreview tweet={tweet} /> : null}
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </Fragment>
      )}
    </PreviewCard.Root>
  )
}

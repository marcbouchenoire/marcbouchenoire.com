import { clsx } from "clsx"
import Image from "next/image"
import headsetReflections from "public/various/headset-reflections.png"
import elementsFood from "public/work/elements/food.png"
import elementsMusic from "public/work/elements/music.png"
import framerMotion from "public/work/framer-motion/static.png"
import liveblocksInbox from "public/work/liveblocks-ui/inbox.png"
import liveblocksMentionSuggestions from "public/work/liveblocks-ui/mention-suggestions.png"
import liveblocksThread from "public/work/liveblocks-ui/thread.png"
import masterThesis from "public/work/master/thesis.png"
import masterVive from "public/work/master/vive.png"
import type { ComponentProps, ReactNode } from "react"
import { LazyVideo } from "src/components/LazyVideo"
import {
  CodeHighlight,
  type CodeHighlightProps
} from "../components/CodeHighlight"
import { FrimoussePicker } from "../components/FrimoussePicker"
import { getMonthlyDownloads } from "../data/get-monthly-downloads"
import styles from "./Work.module.css"

interface BrowserProps extends Omit<ComponentProps<"div">, "title"> {
  /**
   * The window's current URL or title.
   */
  title?: ReactNode

  /**
   * Whether the window appears on its own and can skip the title bar blur on mobile.
   */
  standalone?: boolean

  /**
   * Whether the window is a popup.
   */
  popup?: boolean
}

interface CodeProps
  extends Omit<ComponentProps<"div">, "title" | "children">,
    Pick<CodeHighlightProps, "children" | "lang"> {
  /**
   * The window's current title.
   */
  title?: ReactNode
}

interface PhoneProps extends ComponentProps<"div"> {
  /**
   * The phone's direction.
   */
  direction: "left" | "right"
}

/**
 * A Safari-like browser window.
 *
 * @param props - A set of `div` props.
 * @param [props.popup] - Whether the window is a popup.
 * @param [props.standalone] - Whether this is a single-window illustration.
 * @param [props.title] - The window's current URL or title.
 * @param [props.children] - The window's content.
 * @param [props.className] - A list of one or more classes.
 */
function Browser({
  title,
  standalone,
  popup,
  children,
  className,
  ...props
}: BrowserProps) {
  return (
    <div
      className={clsx(
        className,
        "dark:highlight-invert shadow-floaty overflow-hidden",
        popup ? "rounded-md" : "rounded-lg"
      )}
      {...props}
    >
      <div
        className={clsx(
          "relative grid flex-none items-center bg-gray-50/80 backdrop-saturate-200 dark:bg-gray-800/80",
          standalone ? "sm:backdrop-blur-lg" : "backdrop-blur-lg",
          popup
            ? "h-3.5 grid-cols-[1fr_auto_minmax(0,1fr)] gap-0.5 px-1"
            : "h-8 grid-cols-[1fr_minmax(0,2fr)_minmax(0,1fr)] gap-2 px-3"
        )}
      >
        <div className={clsx("flex", popup ? "gap-0.5" : "gap-1.5")}>
          <div
            className={clsx(
              "aspect-square rounded-full bg-black/10 dark:bg-white/20",
              popup ? "w-1.25" : "w-2.5"
            )}
          />
          <div
            className={clsx(
              "aspect-square rounded-full bg-black/10 dark:bg-white/20",
              popup ? "w-1.25" : "w-2.5"
            )}
          />
          <div
            className={clsx(
              "aspect-square rounded-full bg-black/10 dark:bg-white/20",
              popup ? "w-1.25" : "w-2.5"
            )}
          />
        </div>
        {title &&
          (popup ? (
            <div className="text-center text-[0.375rem] leading-none text-black/40 dark:text-white/40">
              {title}
            </div>
          ) : (
            <div className="text-3xs flex h-5 items-center justify-center rounded-sm bg-black/5 px-3 text-black/40 select-none dark:bg-white/10 dark:text-white/40">
              <span className="max-w-full truncate text-center leading-none">
                {title}
              </span>
            </div>
          ))}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

/**
 * A code editor.
 *
 * @param props - A set of `div` props.
 * @param [props.children] - The editor's content.
 * @param [props.lang] - The editor's language.
 * @param [props.title] - The window's current title.
 * @param [props.className] - A list of one or more classes.
 */
function Code({ children, lang, title, className, ...props }: CodeProps) {
  return (
    <div
      className={clsx(
        className,
        "highlight-invert shadow-floaty overflow-hidden rounded-lg bg-gray-800/90 backdrop-blur-lg backdrop-saturate-200"
      )}
      {...props}
    >
      <div className="relative grid h-5 flex-none grid-cols-[1fr_minmax(0,2fr)_minmax(0,1fr)] items-center gap-2 px-1.5">
        <div className="flex gap-1">
          <div className="aspect-square w-2 rounded-full bg-white/20" />
          <div className="aspect-square w-2 rounded-full bg-white/20" />
          <div className="aspect-square w-2 rounded-full bg-white/20" />
        </div>
        {title && (
          <div className="text-3xs text-center text-white/40">{title}</div>
        )}
      </div>
      <div className="flex-1">
        <CodeHighlight
          className={styles.codeHighlight}
          lang={lang}
          themes="catppuccin-mocha"
        >
          {children}
        </CodeHighlight>
      </div>
    </div>
  )
}

/**
 * An iPhone-like device.
 *
 * @param props - A set of `div` props.
 * @param props.direction - The phone's direction.
 * @param [props.children] - The phone's content.
 * @param [props.className] - A list of one or more classes.
 */
function Phone({ direction, children, className, ...props }: PhoneProps) {
  return (
    <div
      className={clsx(
        className,
        styles.phoneShadow,
        "dark:highlight-invert group shadow-floaty aspect-425/862 rounded-[15.294%/7.541%] bg-white/80 backdrop-blur-lg backdrop-saturate-200 dark:bg-gray-800/80"
      )}
      data-direction={direction}
      {...props}
    >
      <div className="drop-shadow-phone absolute top-[2.7%] bottom-[3.1%] group-data-[direction=left]:right-[5.4%] group-data-[direction=left]:left-[6.35%] group-data-[direction=right]:right-[6.35%] group-data-[direction=right]:left-[5.4%]">
        <svg className="absolute" height={0} role="presentation" width={0}>
          <clipPath clipPathUnits="objectBoundingBox" id="phone-mask">
            <path d="M0.779,0.011 V0.011 c0,0.011,-0.019,0.026,-0.062,0.026 h-0.432 C0.241,0.037,0.222,0.022,0.222,0.011 v0 c0,-0.005,0,-0.011,-0.02,-0.011 H0.116 C0.043,0,0,0.02,0,0.053 v0.893 C0,0.98,0.043,1,0.116,1 h0.769 C0.957,1,1,0.98,1,0.947 V0.053 C1,0.02,0.957,0,0.884,0 h-0.085 C0.779,0,0.779,0.005,0.779,0.011" />
          </clipPath>
        </svg>
        <div className="absolute inset-0 [clip-path:url(#phone-mask)]">
          {children}
        </div>
      </div>
    </div>
  )
}

/**
 * An Apple Vision Pro-like device.
 *
 * @param props - A set of `div` props.
 * @param [props.children] - The headset's content.
 * @param [props.className] - A list of one or more classes.
 */
function Headset({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={clsx(className, "aspect-960/540 will-change-transform")}
      {...props}
    >
      <div className="absolute inset-0 [clip-path:url(#headset-mask)]">
        <svg height={0} role="presentation" width={0}>
          <defs>
            <clipPath clipPathUnits="objectBoundingBox" id="headset-mask">
              <path d="M0.299217 0.016482C0.198539 0.033167 0.089533 0.07584 0.035864 0.243777C-0.023752 0.428302 -0.006564 0.706696 0.06955 0.866579C0.145208 1.02629 0.270395 1.03794 0.365784 0.92305C0.401042 0.873963 0.448941 0.789116 0.5 0.789116C0.551067 0.789116 0.598965 0.874015 0.634216 0.92305C0.725134 1.03794 0.850321 1.02629 0.925979 0.866579C1.00035 0.706699 1.01941 0.428299 0.964219 0.243777C0.912177 0.075841 0.800367 0.033168 0.70014 0.016482C0.567707 -0.005477 0.431516 -0.005477 0.299217 0.016482Z" />
            </clipPath>
          </defs>
        </svg>
        <Image
          alt="Headset reflections"
          aria-hidden
          className="pointer-events-none absolute z-1 h-full w-full mix-blend-overlay"
          src={headsetReflections}
          width="420"
        />
        <Image
          alt="Headset reflections"
          aria-hidden
          className="pointer-events-none absolute z-1 h-full w-full opacity-50"
          src={headsetReflections}
          width="420"
        />
        {children}
      </div>
    </div>
  )
}

/**
 * A book.
 *
 * @param props - A set of `div` props.
 * @param [props.children] - The book's cover.
 * @param [props.className] - A list of one or more classes.
 */
function Book({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(className, "aspect-1214/1702")} {...props}>
      <div
        className={clsx(
          styles.bookBackCoverGradient,
          styles.bookBackCoverSecondaryGradient,
          "shadow-floaty absolute inset-x-0 top-[5%] bottom-[-5%] rounded-[4.615%/3.297%] bg-current"
        )}
      />
      <div
        className={clsx(
          styles.bookPagesGradient,
          "absolute inset-[3%] right-0 bottom-[-3%] z-2 rounded-[4.615%/3.297%] rounded-bl-[3.077%_2.198%] bg-white"
        )}
      />
      <div
        className={clsx(
          styles.bookCoverGradient,
          "absolute inset-0 z-2 overflow-hidden rounded-[4.615%/3.297%] bg-current"
        )}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * A section displaying a selection of projects.
 *
 * @param props - A set of `section` props.
 */
export async function Work({ className, ...props }: ComponentProps<"section">) {
  const frimousseDownloads = (
    await getMonthlyDownloads("frimousse")
  )?.toLocaleString("en-US", { notation: "compact" })

  return (
    <section className={clsx(className, "overflow-x-clip")} {...props}>
      <div className="content content-lg *:squircle-xl sm:*:squircle-2xl lg:*:squircle-3xl">
        <div
          className={clsx(
            "relative mb-5 flex flex-col bg-yellow-400 shadow-xl shadow-yellow-400/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-br before:from-amber-500/60 before:to-amber-500/0 sm:mb-8 sm:flex-row-reverse lg:mb-10 dark:bg-orange-300 dark:shadow-orange-400/10 dark:before:bg-linear-to-tl dark:before:from-yellow-300/60 dark:before:to-yellow-300/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-yellow-900/20 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-yellow-900/40 **:[a]:focus-visible:ring-yellow-950/70 **:[a]:dark:decoration-orange-900/20 **:[a]:dark:hover:decoration-orange-900/40 **:[a]:dark:focus-visible:ring-orange-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-yellow-100/70 sm:basis-1/2 sm:p-12 sm:pl-10 dark:selection:bg-orange-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-yellow-950/90 dark:text-orange-900">
              Frimousse
            </h3>
            <p className="leading-relaxed text-pretty text-yellow-950/80 dark:text-orange-900/80">
              I built an emoji picker for the{" "}
              <a
                href="https://liveblocks.io/comments"
                rel="noreferrer"
                target="_blank"
              >
                Liveblocks
              </a>{" "}
              packages and then open-sourced it as a standalone unstyled library
              called{" "}
              <a
                href="https://frimousse.liveblocks.io/"
                rel="noreferrer"
                target="_blank"
              >
                Frimousse
              </a>
              . It now gets{" "}
              {frimousseDownloads ? `${frimousseDownloads}` : "millions of"}{" "}
              downloads monthly and is used in{" "}
              <a
                href="https://github.com/TypeCellOS/BlockNote"
                rel="noreferrer"
                target="_blank"
              >
                text
              </a>{" "}
              <a
                href="https://github.com/udecode/plate"
                rel="noreferrer"
                target="_blank"
              >
                editors
              </a>{" "}
              out of the box and in products like{" "}
              <a href="https://posthog.com/" rel="noreferrer" target="_blank">
                PostHog
              </a>
              ,{" "}
              <a href="https://buffer.com/" rel="noreferrer" target="_blank">
                Buffer
              </a>
              , and{" "}
              <a
                href="https://github.com/NousResearch/hermes-agent"
                rel="noreferrer"
                target="_blank"
              >
                Hermes
              </a>
              .
            </p>
          </div>
          <div className="xs:pt-10 xs:pb-18 relative flex flex-1 items-center justify-center px-[min(3rem,14%)] pt-8 pb-16 sm:-ml-8 sm:basis-1/2 sm:p-0 lg:-ml-6">
            <div
              className={clsx(
                styles.panels,
                styles.frimousseVisual,
                "relative aspect-4/3 w-full max-w-sm sm:absolute sm:max-w-none"
              )}
            >
              <Browser
                aria-hidden
                className={clsx(
                  styles.frimousseBrowser,
                  "lg:*:backdrop-filter-none w-[72%]"
                )}
                title="frimousse.liveblocks.io"
              >
                <LazyVideo
                  autoPlay="in-view"
                  className="aspect-640/458 w-full bg-white object-cover"
                  loop
                  muted
                  playsInline
                  poster="/work/frimousse/site.webp"
                  preload="metadata"
                  src="/work/frimousse/site.mp4"
                  tabIndex={-1}
                />
              </Browser>
              <Code
                className={clsx(styles.frimousseCode, "w-3/5 text-[1.67cqw]")}
                lang="tsx"
                title="Picker.tsx"
              >
                {`
                  import { EmojiPicker } from "frimousse"

                  export function Picker() {
                    return (
                      <EmojiPicker.Root>
                        <EmojiPicker.Search />
                        <EmojiPicker.Viewport>
                          <EmojiPicker.List />
                        </EmojiPicker.Viewport>
                      </EmojiPicker.Root>
                    )
                  }
                `}
              </Code>
              <FrimoussePicker
                className={clsx(
                  styles.frimoussePicker,
                  "aspect-[0.842] w-[55%] sm:w-[52%]"
                )}
              />
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "relative my-5 flex flex-col bg-violet-500 shadow-xl shadow-violet-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-fuchsia-400/60 before:to-fuchsia-400/0 sm:my-8 sm:flex-row lg:my-10 dark:bg-violet-400 dark:shadow-violet-400/10 dark:before:from-fuchsia-300/60 dark:before:to-fuchsia-300/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-violet-100/30 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-violet-100/50 **:[a]:focus-visible:ring-violet-100/30 **:[a]:dark:decoration-violet-900/20 **:[a]:dark:hover:decoration-violet-900/40 **:[a]:dark:focus-visible:ring-violet-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 dark:selection:bg-violet-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-violet-900">
              Liveblocks UI
            </h3>
            <p className="leading-relaxed text-pretty text-violet-100 dark:text-violet-900/80">
              I focus on the React and UI layers of the Liveblocks packages,
              from{" "}
              <a
                href="https://liveblocks.io/docs/products/comments/default-components"
                rel="noreferrer"
                target="_blank"
              >
                component APIs
              </a>{" "}
              to{" "}
              <a
                href="https://liveblocks.io/docs/products/comments/hooks"
                rel="noreferrer"
                target="_blank"
              >
                hooks
              </a>
              ,{" "}
              <a
                href="https://x.com/marcbouchenoire/status/1720133784966770824"
                rel="noreferrer"
                target="_blank"
              >
                default styles
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/docs/products/comments/primitives"
                rel="noreferrer"
                target="_blank"
              >
                unstyled primitives
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/docs/api-reference/liveblocks-react-ui#Composer"
                rel="noreferrer"
                target="_blank"
              >
                rich text editing
              </a>
              ,{" "}
              <a
                href="https://x.com/marcbouchenoire/status/1953123423359541670"
                rel="noreferrer"
                target="_blank"
              >
                Markdown streaming
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/docs/api-reference/liveblocks-react-flow"
                rel="noreferrer"
                target="_blank"
              >
                collaborative flowcharts
              </a>
              ,{" "}
              <a
                href="https://github.com/liveblocks/liveblocks/blob/main/packages/liveblocks-react-ui/src/utils/cursor-spring.ts"
                rel="noreferrer"
                target="_blank"
              >
                springs
              </a>
              ,{" "}
              <a
                href="https://github.com/liveblocks/liveblocks/tree/main/tools/liveblocks-codemod"
                rel="noreferrer"
                target="_blank"
              >
                codemods
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/docs/api-reference/liveblocks-react-ui#Overrides"
                rel="noreferrer"
                target="_blank"
              >
                internationalization
              </a>
              , and more.
            </p>
          </div>
          <div className="xs:pt-12 xs:pb-14 relative flex flex-1 items-center justify-center px-10 pt-8 pb-12 sm:basis-1/3 sm:p-0 lg:-mr-12 lg:basis-1/2">
            <div className="@container relative aspect-9/7 w-full max-sm:max-w-100 sm:absolute sm:max-lg:-right-14 sm:max-lg:-left-8 sm:max-lg:w-auto">
              <div
                className={clsx(
                  styles.panels,
                  styles.liveblocksVisual,
                  "pointer-events-none absolute inset-0"
                )}
              >
                <div
                  className={clsx(
                    styles.liveblocksInbox,
                    "shadow-floaty pointer-events-auto aspect-460/447 w-[42%] overflow-hidden rounded-[calc(2.6087%+2px)/calc(2.6846%+2px)]"
                  )}
                >
                  <div
                    className={clsx(
                      styles.scrollGradient,
                      styles.scrollGradientDelayed,
                      "absolute inset-0"
                    )}
                  >
                    <Image
                      alt="A notifications inbox"
                      className="absolute h-full w-full object-cover"
                      src={liveblocksInbox}
                      width="190"
                    />
                  </div>
                </div>
                <Code
                  className={clsx(
                    styles.liveblocksCode,
                    "pointer-events-auto h-[60%] w-[52%] text-[1.175cqw] lg:text-[0.32rem]"
                  )}
                  lang="tsx"
                  title="Primitives.tsx"
                >
                  {`
                    import {
                      Composer,
                      Comment,
                    } from "@liveblocks/react-ui/primitives"

                    function CustomComposer(props) {
                      return (
                        <Composer.Form {...props}>
                          <Composer.Editor
                            components={{
                              Mention,
                              MentionSuggestions,
                              Link,
                            }}
                          />
                          <Composer.Submit>Create thread</Composer.Submit>
                        </Composer.Form>
                      );
                    }
                  `}
                </Code>
                <div
                  className={clsx(
                    styles.liveblocksThread,
                    "pointer-events-auto aspect-648/463 w-[54%]"
                  )}
                >
                  <div
                    className={clsx(
                      styles.liveblocksMentionSuggestions,
                      "shadow-floaty absolute bottom-[15.982%] left-[32.4074%] z-1 aspect-135/253 w-[20.833%] overflow-hidden rounded-[6.6667%/3.5573%]"
                    )}
                  >
                    <Image
                      alt="A list of mention suggestions"
                      className="absolute h-full w-full object-cover"
                      src={liveblocksMentionSuggestions}
                      width="60"
                    />
                  </div>
                  <div className="shadow-floaty absolute h-full w-full overflow-hidden rounded-[calc(1.8518%+4px)/calc(2.5918%+4px)]">
                    <div
                      className={clsx(
                        styles.scrollGradient,
                        "absolute inset-0"
                      )}
                    >
                      <Image
                        alt="A thread with 2 comments and a composer"
                        className="absolute h-full w-full object-cover"
                        src={liveblocksThread}
                        width="260"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={clsx(
                    styles.liveblocksChat,
                    "shadow-floaty aspect-24/31 w-[48%] rounded-[5.5556%/4.3011%] bg-white"
                  )}
                >
                  <LazyVideo
                    aria-label="An AI chat checking showtimes and reserving two seats for Mean Girls"
                    autoPlay="in-view"
                    className="h-full w-full rounded-[inherit]"
                    loop
                    muted
                    playsInline
                    poster="/work/liveblocks-ui/ai-chat.webp"
                    preload="metadata"
                    src="/work/liveblocks-ui/ai-chat.mp4"
                    tabIndex={-1}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "relative my-5 flex flex-col bg-indigo-500 shadow-xl shadow-indigo-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-blue-500/40 before:to-blue-500/0 sm:my-8 sm:flex-row-reverse lg:my-10 dark:bg-indigo-400 dark:shadow-indigo-400/10 dark:before:from-blue-400/40 dark:before:to-blue-400/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-blue-100/30 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-blue-100/50 **:[a]:focus-visible:ring-blue-100/30 **:[a]:dark:decoration-blue-900/20 **:[a]:dark:hover:decoration-blue-900/40 **:[a]:dark:focus-visible:ring-blue-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 dark:selection:bg-blue-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-blue-900">
              Liveblocks
            </h3>
            <p className="leading-relaxed text-pretty text-blue-100 dark:text-blue-900/80">
              I was also involved in various other areas of{" "}
              <a href="https://liveblocks.io/" rel="noreferrer" target="_blank">
                Liveblocks
              </a>
              , from working on the dashboard,{" "}
              <a
                href="https://liveblocks.io/docs"
                rel="noreferrer"
                target="_blank"
              >
                the docs
              </a>
              , and the{" "}
              <a
                href="https://liveblocks.io/examples/collaborative-spreadsheet-advanced"
                rel="noreferrer"
                target="_blank"
              >
                examples
              </a>{" "}
              <a
                href="https://liveblocks.io/examples"
                rel="noreferrer"
                target="_blank"
              >
                gallery
              </a>
              , to building{" "}
              <a
                href="https://x.com/marcbouchenoire/status/2098051392497668604"
                rel="noreferrer"
                target="_blank"
              >
                fun
              </a>{" "}
              <a
                href="https://x.com/marcbouchenoire/status/1800908933466587434"
                rel="noreferrer"
                target="_blank"
              >
                multiplayer
              </a>{" "}
              <a
                href="https://x.com/marcbouchenoire/status/1622620130998906880"
                rel="noreferrer"
                target="_blank"
              >
                landing
              </a>{" "}
              <a
                href="https://x.com/marcbouchenoire/status/1559853004597202944"
                rel="noreferrer"
                target="_blank"
              >
                pages
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/blog/how-to-build-undo-redo-in-a-multiplayer-environment"
                rel="noreferrer"
                target="_blank"
              >
                interactive blog posts
              </a>
              ,{" "}
              <a
                href="https://liveblocks.io/devtools"
                rel="noreferrer"
                target="_blank"
              >
                a DevTools browser extension
              </a>
              , and more.
            </p>
          </div>
          <div className="xs:pb-16 relative flex flex-1 items-center justify-center px-12 pb-14 sm:-ml-12 sm:basis-1/3 sm:p-0 lg:basis-1/2">
            <div
              className={clsx(
                styles.panels,
                "pointer-events-none relative aspect-4/3 w-full max-w-sm sm:absolute sm:max-w-none lg:aspect-9/7"
              )}
            >
              <Browser
                className={clsx(
                  styles.liveblocksProduct,
                  "pointer-events-auto w-[65%] lg:w-[75%]"
                )}
                title="liveblocks.io"
              >
                <div className="relative aspect-920/560 bg-black">
                  <LazyVideo
                    autoPlay="in-view"
                    className="absolute h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    poster="/work/liveblocks/product.webp"
                    preload="metadata"
                    src="/work/liveblocks/product.mp4"
                    tabIndex={-1}
                  />
                </div>
              </Browser>
              <Browser
                className={clsx(
                  styles.liveblocksMarketing,
                  "pointer-events-auto w-[65%] lg:w-[75%]"
                )}
                title="liveblocks.io"
              >
                <div className="relative aspect-920/560 bg-black">
                  <LazyVideo
                    autoPlay="in-view"
                    className="absolute h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    poster="/work/liveblocks/marketing.webp"
                    preload="metadata"
                    src="/work/liveblocks/marketing.mp4"
                    tabIndex={-1}
                  />
                </div>
              </Browser>
              <Browser
                className={clsx(
                  styles.liveblocksDevTools,
                  "pointer-events-auto w-[29%] sm:w-[31.5%] lg:w-[28%]"
                )}
                popup
                title="DevTools"
              >
                <div className="relative aspect-574/760 bg-black">
                  <LazyVideo
                    autoPlay="in-view"
                    className="absolute h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    poster="/work/liveblocks/devtools.webp"
                    preload="metadata"
                    src="/work/liveblocks/devtools.mp4"
                    tabIndex={-1}
                  />
                </div>
              </Browser>
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "relative mb-5 flex flex-col bg-sky-500 shadow-xl shadow-sky-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-cyan-400/80 before:to-cyan-400/0 sm:mb-8 sm:flex-row lg:mb-10 dark:bg-sky-400 dark:shadow-sky-400/10 dark:before:from-cyan-300/80 dark:before:to-cyan-300/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-sky-100/30 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-sky-100/50 **:[a]:focus-visible:ring-sky-100/30 **:[a]:dark:decoration-sky-900/20 **:[a]:dark:hover:decoration-sky-900/40 **:[a]:dark:focus-visible:ring-sky-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 sm:pr-10 dark:selection:bg-sky-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-sky-900">
              Framer.com
            </h3>
            <p className="leading-relaxed text-pretty text-sky-100 dark:text-sky-900/80">
              As part of the site team, I worked on various aspects of{" "}
              <a
                href="https://www.framer.com/"
                rel="noreferrer"
                target="_blank"
              >
                framer.com
              </a>
              . From rewriting it from the ground up using{" "}
              <a href="https://nextjs.org/" rel="noreferrer" target="_blank">
                Next.js
              </a>
              ,{" "}
              <a href="https://www.sanity.io/" rel="noreferrer" target="_blank">
                Sanity
              </a>{" "}
              and SCSS modules, to building interactive landing pages, search
              systems, custom hooks to orchestrate scroll animations, and more.
            </p>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-12 pt-0 pb-16 sm:-mr-12 sm:basis-1/3 sm:p-0 lg:-mr-12 lg:basis-1/2">
            <div className="flex w-full max-w-sm items-center sm:absolute sm:inset-0 sm:max-w-none lg:-bottom-20">
              <Browser
                className={clsx(styles.framerBrowser, "z-2 w-full")}
                standalone
                title="framer.com"
              >
                <div className="relative aspect-920/560 bg-black">
                  <LazyVideo
                    autoPlay="in-view"
                    className="absolute h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    poster="/work/framer.com/video.webp"
                    preload="metadata"
                    src="/work/framer.com/video.mp4"
                    tabIndex={-1}
                  />
                </div>
              </Browser>
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "relative my-5 flex flex-col bg-fuchsia-600 shadow-xl shadow-fuchsia-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-rose-400/60 before:to-rose-400/0 sm:my-8 sm:flex-row-reverse lg:my-10 dark:bg-fuchsia-400 dark:shadow-fuchsia-400/10 dark:before:from-rose-300/60 dark:before:to-rose-300/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-fuchsia-100/30 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-fuchsia-100/50 **:[a]:focus-visible:ring-fuchsia-100/30 **:[a]:dark:decoration-fuchsia-900/20 **:[a]:dark:hover:decoration-fuchsia-900/40 **:[a]:dark:focus-visible:ring-fuchsia-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 dark:selection:bg-fuchsia-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-fuchsia-900">
              Framer Motion
            </h3>
            <p className="leading-relaxed text-pretty text-fuchsia-100 dark:text-fuchsia-900/80">
              I worked on{" "}
              <a
                href="https://www.framer.com/motion"
                rel="noreferrer"
                target="_blank"
              >
                Framer Motion
              </a>
              ’s initial public release and its subsequent redesign. From
              drafting its branding to designing and building its landing page,
              using interactive examples to teach concepts like declarative
              animations and gestures.
            </p>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-12 pt-0 sm:-ml-12 sm:aspect-auto sm:basis-1/3 sm:p-0 lg:basis-1/2">
            <div
              className={clsx(
                styles.panels,
                "pointer-events-none relative aspect-4/3 w-full max-w-sm sm:absolute sm:max-w-none lg:aspect-9/7"
              )}
            >
              <Browser
                className={clsx(
                  styles.framerMotionOriginal,
                  "pointer-events-auto w-[60%] lg:w-[80%]"
                )}
                title={
                  <>
                    framer.com
                    <span className="text-black/20 dark:text-white/20">
                      /motion
                    </span>
                  </>
                }
              >
                <div className="relative aspect-920/560 bg-black">
                  <Image
                    alt="The Framer Motion website"
                    className="absolute h-full w-full object-cover"
                    src={framerMotion}
                    width="350"
                  />
                </div>
              </Browser>
              <Browser
                className={clsx(
                  styles.framerMotionRedesign,
                  "pointer-events-auto w-[80%]"
                )}
                title={
                  <>
                    framer.com
                    <span className="text-black/20 dark:text-white/20">
                      /motion
                    </span>
                  </>
                }
              >
                <div className="relative aspect-920/560 bg-black">
                  <LazyVideo
                    autoPlay="in-view"
                    className="absolute h-full w-full object-cover"
                    loop
                    muted
                    playsInline
                    poster="/work/framer-motion/video.webp"
                    preload="metadata"
                    src="/work/framer-motion/video.mp4"
                    tabIndex={-1}
                  />
                </div>
              </Browser>
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "relative mt-5 flex flex-col bg-orange-500 shadow-xl shadow-orange-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-yellow-400/60 before:to-yellow-400/0 sm:mt-8 sm:flex-row lg:mt-10 dark:bg-orange-300 dark:shadow-orange-400/10 dark:before:from-yellow-300/60 dark:before:to-yellow-300/0",
            "**:[a]:focusable **:[a]:rounded-xs **:[a]:font-medium **:[a]:underline **:[a]:decoration-orange-100/30 **:[a]:decoration-2 **:[a]:underline-offset-2 **:[a]:transition **:[a]:duration-100 **:[a]:hover:decoration-orange-100/50 **:[a]:focus-visible:ring-orange-100/30 **:[a]:dark:decoration-orange-900/20 **:[a]:dark:hover:decoration-orange-900/40 **:[a]:dark:focus-visible:ring-orange-900/20"
          )}
        >
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 sm:pr-10 dark:selection:bg-orange-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-orange-900">
              Sketch Elements
            </h3>
            <p className="leading-relaxed text-pretty text-orange-100 dark:text-orange-900/80">
              I designed{" "}
              <a
                href="https://web.archive.org/web/20171223053127/https://sketchapp.com/elements"
                rel="noreferrer"
                target="_blank"
              >
                Sketch Elements
              </a>
              , a UI kit built with and distributed by{" "}
              <a
                href="https://www.sketch.com/"
                rel="noreferrer"
                target="_blank"
              >
                Sketch
              </a>{" "}
              as a Library. It started out as a simple template to get started
              on a new iOS project but ended up heavily focusing on
              customization, showcasing advanced Symbols use cases.
            </p>
          </div>
          <div className="md:@container-size relative flex flex-1 items-center justify-center max-sm:-mb-6 sm:-mr-12 sm:basis-1/3">
            <div
              className={clsx(
                styles.sketchPhones,
                "relative z-2 m-12 grid aspect-square w-full max-w-sm grid-cols-2 gap-8 sm:absolute sm:m-0 sm:max-w-88 lg:grid-cols-[1fr_1.2fr]"
              )}
            >
              <Phone
                className="relative -mb-8 self-end max-sm:backdrop-blur-none md:-mb-16"
                direction="right"
              >
                <div
                  className={clsx(
                    styles.scrollGradient,
                    "absolute inset-0 overflow-hidden"
                  )}
                >
                  <Image
                    alt="A food app interface"
                    className="absolute h-full w-full object-cover"
                    src={elementsFood}
                    width="180"
                  />
                </div>
              </Phone>
              <Phone
                className="relative max-sm:backdrop-blur-none"
                direction="right"
              >
                <div
                  className={clsx(
                    styles.scrollGradient,
                    styles.scrollGradientDelayed,
                    "absolute inset-0 overflow-hidden"
                  )}
                >
                  <Image
                    alt="A music app interface"
                    className="absolute h-full w-full object-cover"
                    src={elementsMusic}
                    width="180"
                  />
                </div>
              </Phone>
            </div>
          </div>
        </div>
        <div className="relative my-5 flex flex-col bg-rose-500 shadow-xl shadow-rose-500/10 before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-linear-to-tl before:from-orange-400/60 before:to-orange-400/0 sm:my-8 sm:flex-row-reverse lg:my-10 dark:bg-rose-400 dark:shadow-rose-400/10 dark:before:from-orange-300/60 dark:before:to-orange-300/0">
          <div className="z-1 flex-1 p-8 selection:bg-white/30 sm:basis-1/2 sm:p-12 dark:selection:bg-rose-900/30">
            <h3 className="mb-3 text-lg leading-none font-semibold text-pretty text-white dark:text-rose-900">
              Master’s degree
            </h3>
            <p className="leading-relaxed text-pretty text-rose-100 dark:text-rose-900/80">
              During my master’s in interaction design, I worked on language
              learning through the lens of immersive interfaces. My thesis
              focused on language immersion and some of its ideas resulted in a
              series of prototypes, exploring gestural interactions and other
              aspects of spatial computing.
            </p>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-12 pt-0 sm:-ml-12 sm:aspect-auto sm:basis-1/3 sm:p-0 lg:basis-1/2">
            <div className="drop-shadow-floaty pointer-events-none relative z-2 aspect-4/3 w-full max-w-sm bg-green-600/0 sm:absolute sm:max-w-none lg:aspect-9/7">
              <Headset className="pointer-events-auto absolute top-[16%] w-[90%] -rotate-z-6">
                <LazyVideo
                  autoPlay="in-view"
                  className="absolute h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  poster="/work/master/headset.webp"
                  preload="metadata"
                  src="/work/master/headset.mp4"
                  tabIndex={-1}
                />
              </Headset>
              <div className="pointer-events-auto absolute top-[49%] right-[10%] aspect-768/593 w-[36%]">
                <Image
                  alt="An HTC Vive VR headset"
                  className="absolute h-full w-full object-cover"
                  src={masterVive}
                  width="160"
                />
              </div>
              <Phone
                className="pointer-events-auto absolute top-[56%] right-[19%] w-[12%] -rotate-z-8"
                direction="left"
              >
                <LazyVideo
                  autoPlay="in-view"
                  className="absolute h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  poster="/work/master/phone.webp"
                  preload="metadata"
                  src="/work/master/phone.mp4"
                  tabIndex={-1}
                />
              </Phone>
              <Book className="pointer-events-auto absolute top-[40%] right-0 w-[24%] rotate-z-6 text-[#f17a54]">
                <Image
                  alt="The cover of my master’s thesis"
                  className="absolute h-full w-full"
                  src={masterThesis}
                  width="130"
                />
              </Book>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

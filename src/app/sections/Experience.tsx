import { clsx } from "clsx"
import type { ComponentProps } from "react"

/**
 * A section listing roles and degrees.
 *
 * @param props - A set of `section` props.
 * @param [props.className] - A list of one or more classes.
 */
export function Experience({ className, ...props }: ComponentProps<"section">) {
  return (
    <section className={clsx(className, "content")} {...props}>
      <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
        Experience
      </h2>
      <p className="dark:text-gray-350 max-w-[46ch] leading-relaxed text-gray-500">
        The places I’ve worked and studied at.
      </p>
      <ul className="mt-8 grid gap-9">
        <li>
          <a
            aria-label="Liveblocks"
            className="group focusable focus-visible:ring-liveblocks/40 dark:focus-visible:ring-liveblocks-dark/40 flex items-start gap-4 rounded-sm ring-offset-5 transition dark:ring-offset-gray-900"
            href="https://liveblocks.io/"
            rel="noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="bg-liveblocks/10 text-liveblocks group-hover:bg-liveblocks/20 group-focus:bg-liveblocks/20 dark:bg-liveblocks-dark/20 dark:text-liveblocks-dark dark:group-hover:bg-liveblocks-dark/30 dark:group-focus:bg-liveblocks-dark/30 size-13 flex-none rounded-md transition"
              viewBox="0 0 56 56"
            >
              <path
                d="M34.464 18H12l6.465 7v9.667l16-16.667ZM21.535 38H44l-6.464-7v-9.667L21.535 38Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-700 dark:text-gray-100">
                Liveblocks
              </h3>
              <ul className="mt-1.5 grid gap-1.5">
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Staff Design Engineer
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2023">2023</time>
                    <span className="mx-0.5">–</span>
                    <span className="relative inline-block before:invisible before:content-['0000']">
                      <span className="absolute inset-0">Now</span>
                    </span>
                  </span>
                </li>
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Senior Design Engineer
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2022">2022</time>
                    <span className="mx-0.5">–</span>
                    <time dateTime="2023">2023</time>
                  </span>
                </li>
              </ul>
            </div>
          </a>
        </li>
        <li>
          <a
            aria-label="Framer"
            className="group focusable focus-visible:ring-framer/40 dark:focus-visible:ring-framer-dark/40 flex items-start gap-4 rounded-sm ring-offset-5 transition dark:ring-offset-gray-900"
            href="https://www.framer.com/"
            rel="noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="bg-framer/10 text-framer group-hover:bg-framer/20 group-focus:bg-framer/20 dark:bg-framer-dark/20 dark:text-framer-dark dark:group-hover:bg-framer-dark/30 dark:group-focus:bg-framer-dark/30 size-13 flex-none rounded-md transition"
              viewBox="0 0 56 56"
            >
              <path
                d="M18 14h20v10H28L18 14Zm0 10h10l10 10H28v10L18 34V24Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-700 dark:text-gray-100">
                Framer
              </h3>
              <ul className="mt-1.5 grid gap-1.5">
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Design Engineer
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2021">2021</time>
                    <span className="mx-0.5">–</span>
                    <time dateTime="2022">2022</time>
                  </span>
                </li>
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Product Designer
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2019">2019</time>
                    <span className="mx-0.5">–</span>
                    <time dateTime="2021">2021</time>
                  </span>
                </li>
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Product Design Intern
                  </span>
                  <time
                    className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500"
                    dateTime="2019"
                  >
                    2019
                  </time>
                </li>
              </ul>
            </div>
          </a>
        </li>
        <li>
          <a
            aria-label="Awkward"
            className="group focusable focus-visible:ring-awkward/40 dark:focus-visible:ring-awkward-dark/40 flex items-start gap-4 rounded-sm ring-offset-5 transition dark:ring-offset-gray-900"
            href="https://www.awkward.co/"
            rel="noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="bg-awkward/10 text-awkward group-hover:bg-awkward/20 group-focus:bg-awkward/20 dark:bg-awkward-dark/20 dark:text-awkward-dark dark:group-hover:bg-awkward-dark/30 dark:group-focus:bg-awkward-dark/30 size-13 flex-none rounded-md transition"
              viewBox="0 0 56 56"
            >
              <path
                d="m15.232 36.917-2.23-17.74a.34.34 0 0 1 .028-.183.356.356 0 0 1 .12-.144.375.375 0 0 1 .368-.036l10.065 4.484a.377.377 0 0 0 .306 0l16.595-7.267a.379.379 0 0 1 .348.025.343.343 0 0 1 .168.295v23.305a.357.357 0 0 1-.163.285.374.374 0 0 1-.336.035l-17.028-6.563a.377.377 0 0 0-.306 0l-7.413 3.773a.378.378 0 0 1-.46-.116.346.346 0 0 1-.062-.153Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-700 dark:text-gray-100">
                Awkward
              </h3>
              <ul className="mt-1.5 grid gap-1.5">
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Product Design Intern
                  </span>
                  <time
                    className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500"
                    dateTime="2018"
                  >
                    2018
                  </time>
                </li>
              </ul>
            </div>
          </a>
        </li>
        <li>
          <a
            aria-label="L’École de Design"
            className="group focusable focus-visible:ring-lecolededesign/40 dark:focus-visible:ring-lecolededesign-dark/40 flex items-start gap-4 rounded-sm ring-offset-5 transition dark:ring-offset-gray-900"
            href="https://lecolededesign.com/en"
            rel="noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="bg-lecolededesign/10 text-lecolededesign group-hover:bg-lecolededesign/20 group-focus:bg-lecolededesign/20 dark:bg-lecolededesign-dark/20 dark:text-lecolededesign-dark dark:group-hover:bg-lecolededesign-dark/30 dark:group-focus:bg-lecolededesign-dark/30 size-13 flex-none rounded-md transition"
              viewBox="0 0 56 56"
            >
              <path
                d="M14 43V28.09L33 13v7.148L42 13v14.727L23 43v-7.234L14 43Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-700 dark:text-gray-100">
                L’École de Design
              </h3>
              <ul className="mt-1.5 grid gap-1.5">
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Master’s degree in Immersive Design
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2017">2017</time>
                    <span className="mx-0.5">–</span>
                    <time dateTime="2019">2019</time>
                  </span>
                </li>
                <li className="flex items-baseline-last gap-3 text-gray-500 dark:text-gray-400">
                  <span className="min-w-0 flex-1 overflow-hidden after:mr-[-100%] after:inline-block after:w-full after:translate-x-3 after:border-b after:border-dotted after:border-gray-300 after:align-[0.15em] dark:after:border-gray-700">
                    Bachelor’s degree in Interaction Design
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-gray-400 tabular-nums dark:text-gray-500">
                    <time dateTime="2014">2014</time>
                    <span className="mx-0.5">–</span>
                    <time dateTime="2017">2017</time>
                  </span>
                </li>
              </ul>
            </div>
          </a>
        </li>
      </ul>
    </section>
  )
}

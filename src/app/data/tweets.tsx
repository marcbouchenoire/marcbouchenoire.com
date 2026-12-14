import type { PropsWithChildren, ReactNode } from "react"

export interface Tweet {
  /**
   * The tweet's ID.
   */
  id: string

  /**
   * The date when the tweet was posted.
   */
  date: string

  /**
   * The content of the tweet.
   */
  text: ReactNode
}

function Highlight({ children }: PropsWithChildren) {
  return (
    <span className="text-twitter dark:text-twitter-dark underline decoration-current/50 underline-offset-2">
      {children}
    </span>
  )
}

export const TWEETS = {
  frimousse: {
    id: "1902723762622967936",
    date: "Mar 20, 2025",
    text: (
      <>
        We’re open-sourcing Frimousse—a lightweight, unstyled (but with a{" "}
        <Highlight>@shadcn</Highlight>/ui version too), and composable emoji
        picker for React. 😊{"\n\n"}
        <Highlight>frimousse.liveblocks.io</Highlight>
      </>
    )
  },
  styleSystems: {
    id: "1720133784966770824",
    date: "Nov 2, 2023",
    text: "Some random highlights about Liveblocks Comments’ default components:\n\n✦ Theming is based on CSS variables, and it uses `color-mix()` internally to generate color scales automatically (as a default, each value is still overridable)."
  },
  markdownStreaming: {
    id: "1953123423359541670",
    date: "Aug 6, 2025",
    text: "We’re exploring ways to improve how Markdown is rendered in our components during streaming.\n\n• Complete partial syntax when possible (bold, links, table headers, …)\n• Buffer incomplete elements (partial images, broken emojis, …)"
  },
  multiplayerCursors: {
    id: "2098051392497668604",
    date: "Sep 10, 2026",
    text: (
      <>
        We made a new <Highlight>liveblocks.io</Highlight> 3D hero 💧
      </>
    )
  },
  multiplayerHero: {
    id: "1800908933466587434",
    date: "Jun 12, 2024",
    text: (
      <>
        New <Highlight>liveblocks.io</Highlight>, new multiplayer hero. 🎲
      </>
    )
  },
  multiplayerGrid: {
    id: "1622620130998906880",
    date: "Feb 6, 2023",
    text: (
      <>
        We made another multiplayer grid for the new{" "}
        <Highlight>liveblocks.io</Highlight>. 🫧
      </>
    )
  },
  examplesGallery: {
    id: "1559853004597202944",
    date: "Aug 17, 2022",
    text: (
      <>
        Yesterday we released our new examples gallery and its multiplayer
        header background. 🏁{"\n\n"}
        Give it a try → <Highlight>liveblocks.io/examples</Highlight>
      </>
    )
  },
  devTools: {
    id: "1623682243091628033",
    date: "Feb 9, 2023",
    text: (
      <>
        🛠️ Introducing Liveblocks DevTools for Chrome, Firefox, and Edge.{"\n\n"}
        A browser extension to inspect your collaborative experiences.{"\n\n"}
        <Highlight>liveblocks.io/devtools</Highlight>
      </>
    )
  }
} satisfies Record<string, Tweet>

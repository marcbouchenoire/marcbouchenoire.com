import { cacheLife } from "next/cache"
import { getLatestFilms } from "./data/get-latest-films"
import { getLatestSongs } from "./data/get-latest-songs"
import { Activity } from "./sections/Activity"
import { Experience } from "./sections/Experience"
import { Introduction } from "./sections/Introduction"
import { Projects } from "./sections/Projects"
import { Work } from "./sections/Work"

export default function Page() {
  return (
    <div className="flex w-full flex-1 flex-col gap-16 md:gap-20 lg:gap-24">
      <Introduction />
      <Work />
      <Projects />
      <Experience />
      <RecentActivity />
    </div>
  )
}

async function RecentActivity() {
  "use cache"

  const [songs, films] = await Promise.all([
    getLatestSongs({ includeNowPlaying: false }),
    getLatestFilms()
  ])

  if (songs.length && films.length) {
    cacheLife("days")
  } else {
    cacheLife("minutes")
  }

  return (
    <Activity films={films} refreshAction={refreshActivity} songs={songs} />
  )
}

async function refreshActivity() {
  "use server"

  const [songs, films] = await Promise.all([getLatestSongs(), getLatestFilms()])
  return { songs, films }
}

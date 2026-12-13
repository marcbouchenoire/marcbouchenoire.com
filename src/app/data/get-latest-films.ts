"use cache: remote"

import { XMLParser } from "fast-xml-parser"
import { decode } from "html-entities"
import { cacheLife } from "next/cache"

const LETTERBOXD_USERNAME = "marcbouchenoire"
const LETTERBOXD_URL = "https://letterboxd.com"
const LETTERBOXD_FEED = `${LETTERBOXD_URL}/${LETTERBOXD_USERNAME}/rss/`
const LETTERBOXD_FILM_URL = (film: string) => `${LETTERBOXD_URL}/film/${film}/`
const FILMS_LIMIT = 3

interface XMLParserDocument<T> {
  /**
   * A parsed RSS document.
   */
  rss: T
}

interface LetterboxdFilmEntry {
  /**
   * A unique identifer.
   */
  guid: string

  /**
   * The film entry's title.
   */
  title: string

  /**
   * The film entry's description.
   */
  description: string

  /**
   * The film's Letterboxd URL.
   */
  link: string

  /**
   * The film's title.
   */
  "letterboxd:filmTitle": string

  /**
   * The year during which the film was released.
   */
  "letterboxd:filmYear": number

  /**
   * The film's rating.
   */
  "letterboxd:memberRating": number

  /**
   * The date at which the film was watched.
   */
  "letterboxd:watchedDate": string

  /**
   * Whether the film was already watched before.
   */
  "letterboxd:rewatch": "Yes" | "No"
}

interface LetterboxdUnknownEntry {
  [key: string]: unknown | undefined

  /**
   * The date at which the film was watched.
   */
  "letterboxd:watchedDate"?: never
}

interface LetterboxdResponse {
  /**
   * A parsed RSS feed.
   */
  channel: {
    /**
     * The feed's title.
     */
    title: string

    /**
     * The feed's description.
     */
    description: string

    /**
     * The feed's URL.
     */
    link: string

    /**
     * The feed's content.
     */
    item?: (LetterboxdFilmEntry | LetterboxdUnknownEntry)[]
  }
}

export interface Film {
  /**
   * The date at which the film was watched.
   */
  date: string

  /**
   * The film's poster.
   */
  poster?: string

  /**
   * The film's attributed rating.
   */
  rating?: number

  /**
   * Whether the film was already watched before.
   */
  rewatch: boolean

  /**
   * The film's title.
   */
  title: string

  /**
   * The film's Letterboxd URL.
   */
  url: string

  /**
   * The film's release year.
   */
  year: number
}

/**
 * Format a Letterboxd film entry.
 *
 * @param entry - A Letterboxd film entry.
 */
function formatFilm(entry: LetterboxdFilmEntry): Film {
  const [poster] =
    entry.description.match(/(http(s?):)([\s\w./|-])*\.jpg/) ?? []
  const [, slug] = entry.link.match(/film\/([^/]*)\/?/) ?? []

  return {
    title: decode(entry["letterboxd:filmTitle"]),
    year: entry["letterboxd:filmYear"],
    rating: entry["letterboxd:memberRating"],
    date: entry["letterboxd:watchedDate"],
    rewatch: entry["letterboxd:rewatch"] === "Yes",
    poster,
    url: LETTERBOXD_FILM_URL(slug)
  }
}

/**
 * Fetch the latest films I watched from Letterboxd.
 */
export async function getLatestFilms(): Promise<Film[]> {
  try {
    const response = await fetch(LETTERBOXD_FEED, {
      signal: AbortSignal.timeout(5000)
    })
    if (!response.ok) {
      throw new Error(
        `Could not fetch the Letterboxd feed (${response.status})`
      )
    }

    const parser = new XMLParser({
      isArray: (_, path) => path === "rss.channel.item",
      tagValueProcessor: (tag, value) =>
        tag === "letterboxd:filmTitle" ? undefined : value
    })
    const { rss }: XMLParserDocument<LetterboxdResponse> = parser.parse(
      await response.text()
    )

    const films = (rss.channel.item ?? [])
      .filter(
        (item): item is LetterboxdFilmEntry => "letterboxd:watchedDate" in item
      )
      .sort((first, second) =>
        second["letterboxd:watchedDate"].localeCompare(
          first["letterboxd:watchedDate"]
        )
      )
      .slice(0, FILMS_LIMIT)
      .map(formatFilm)

    if (films.length) {
      cacheLife("hours")
      return films
    }
  } catch (error) {
    console.error(error)
  }

  cacheLife({ revalidate: 0, expire: 0 })
  return []
}

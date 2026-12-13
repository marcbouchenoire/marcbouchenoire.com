"use cache: remote"

import { cacheLife } from "next/cache"
import { PHASE_PRODUCTION_BUILD } from "next/constants"

const LASTFM_API = "https://ws.audioscrobbler.com/2.0"
const LASTFM_USERNAME = "marcbouchenoire"
const LASTFM_ENDPOINT = (limit: number) => {
  return `${LASTFM_API}?method=user.getRecentTracks&api_key=${process.env.LASTFM_API_TOKEN}&format=json&user=${LASTFM_USERNAME}&limit=${limit}`
}
const SONGS_LIMIT = 3
const NOW_PLAYING_DEDUPLICATION_THRESHOLD = 5 * 60 * 1000

type LastFmBoolean = "0" | "1"

interface LastFmText<T = string> {
  /**
   * The value's content.
   */
  "#text": T
}

interface LastFmMusicBrainzId extends LastFmText {
  /**
   * A MusicBrainz identifier.
   */
  mbid: string
}

interface LastFmImage extends LastFmText {
  /**
   * The image's size.
   */
  size: "small" | "medium" | "large" | "extralarge"
}

interface LastFmTrackDate extends LastFmText {
  /**
   * A Unix timestamp.
   */
  uts: string
}

interface LastFmRecentTrackAttributes {
  /**
   * Whether the track is currently playing.
   */
  nowplaying: string
}

interface LastFmRecentTrack {
  /**
   * A list of track-specific attributes.
   */
  "@attr"?: LastFmRecentTrackAttributes

  /**
   * The track's MusicBrainz identifier.
   */
  mbid: string

  /**
   * The track's name.
   */
  name: string

  /**
   * The album the track is featured in.
   */
  album: LastFmMusicBrainzId

  /**
   * The track's artist.
   */
  artist: LastFmMusicBrainzId

  /**
   * The track's Last.fm URL.
   */
  url: string

  /**
   * A cover art image in various sizes.
   */
  image: LastFmImage[]

  /**
   * Whether a preview is available for streaming.
   */
  streamable: LastFmBoolean

  /**
   * The date at which the track was listened to.
   */
  date?: LastFmTrackDate
}

interface LastFmRecentTracksAttributes {
  /**
   * The total amount of tracks.
   */
  total: string

  /**
   * The amount of tracks per page.
   */
  perPage: string

  /**
   * The current page index.
   */
  page: string

  /**
   * The total amount of pages.
   */
  totalPages: string
}

interface LastFmRecentTracks {
  /**
   * A list of response-specific attributes.
   */
  "@attr": LastFmRecentTracksAttributes

  /**
   * A list of tracks.
   */
  track: LastFmRecentTrack[]
}

interface LastFmResponse {
  /**
   * The response's main content.
   */
  recenttracks: LastFmRecentTracks
}

export interface Song {
  /**
   * The song's title.
   */
  title: string

  /**
   * The song's artist.
   */
  artist: string

  /**
   * The song's Last.fm URL.
   */
  url: string

  /**
   * The song's cover art.
   */
  cover?: string

  /**
   * The date at which the song was listened to as a timestamp in milliseconds.
   */
  date?: number

  /**
   * Whether the song is currently playing.
   */
  playing: boolean
}

/**
 * Format a Last.fm track.
 *
 * @param track - A Last.fm track.
 */
function formatSong(track: LastFmRecentTrack): Song {
  const date = track.date?.uts ? Number(track.date.uts) * 1000 : undefined

  return {
    title: track.name,
    artist: track.artist["#text"],
    date,
    url: track.url,
    cover: track.image.find((image) => image.size === "large")?.["#text"],
    playing: track["@attr"]?.nowplaying === "true"
  }
}

interface GetLatestSongsOptions {
  includeNowPlaying?: boolean
}

/**
 * Fetch the latest songs I listened to from Last.fm.
 *
 * @param [options.includeNowPlaying] - Whether to include the currently playing song.
 */
export async function getLatestSongs({
  includeNowPlaying = process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD
}: GetLatestSongsOptions = {}): Promise<Song[]> {
  if (!process.env.LASTFM_API_TOKEN) {
    cacheLife({ revalidate: 0, expire: 0 })
    return []
  }

  try {
    const response = await fetch(LASTFM_ENDPOINT(SONGS_LIMIT + 1), {
      signal: AbortSignal.timeout(5000)
    })
    if (!response.ok) {
      throw new Error(`Could not fetch Last.fm tracks (${response.status})`)
    }

    const { recenttracks }: LastFmResponse = await response.json()
    let songs = recenttracks.track.map(formatSong)
    if (!includeNowPlaying) {
      songs = songs.filter((song) => !song.playing && song.date !== undefined)
    }

    const [latestSong, previousSong] = songs

    // De-duplicate the first "now playing" song if needed
    if (
      latestSong?.playing &&
      previousSong?.date !== undefined &&
      latestSong.url === previousSong.url &&
      Date.now() - previousSong.date < NOW_PLAYING_DEDUPLICATION_THRESHOLD
    ) {
      // Last.fm can list the same listen as both playing and completed.
      songs.splice(1, 1)
    }

    if (songs.length) {
      cacheLife("seconds")
      return songs.slice(0, SONGS_LIMIT)
    }
  } catch (error) {
    console.error(error)
  }

  cacheLife({ revalidate: 0, expire: 0 })
  return []
}

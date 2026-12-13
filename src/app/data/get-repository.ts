"use cache"

import { cacheLife } from "next/cache"

const GITHUB_API = "https://api.github.com"

interface GitHubResponse {
  /**
   * The date at which the repository was created.
   */
  created_at: string

  /**
   * The date at which the repository was last updated.
   */
  updated_at: string

  /**
   * The date at which the repository was last pushed to.
   */
  pushed_at: string

  /**
   * The amount of forks.
   */
  forks_count: number

  /**
   * The amount of opened issues.
   */
  open_issues_count: number

  /**
   * The amount of stars.
   */
  stargazers_count: number

  /**
   * The amount of users watching the repository.
   */
  watchers_count: number
}

interface Repository {
  /**
   * The date at which the repository was created.
   */
  created: string

  /**
   * The date at which the repository was last updated.
   */
  updated: string

  /**
   * The date at which the repository was last pushed to.
   */
  pushed: string

  /**
   * The amount of forks.
   */
  forks: number

  /**
   * The amount of opened issues.
   */
  issues: number

  /**
   * The amount of stars.
   */
  stars: number

  /**
   * The amount of users watching the repository.
   */
  watchers: number
}

/**
 * Get a repository's information with the GitHub API.
 *
 * @param repository - The repository to get.
 */
export async function getRepository(
  repository: string
): Promise<Repository | undefined> {
  const token = process.env.GITHUB_ACCESS_TOKEN

  try {
    const result = await fetch(`${GITHUB_API}/repos/${repository}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      signal: AbortSignal.timeout(5000)
    })
    if (!result.ok) {
      throw new Error(`Could not fetch ${repository} (${result.status})`)
    }

    const response: GitHubResponse = await result.json()

    cacheLife("days")
    return {
      created: response.created_at,
      updated: response.updated_at,
      pushed: response.pushed_at,
      forks: response.forks_count,
      issues: response.open_issues_count,
      stars: response.stargazers_count,
      watchers: response.watchers_count
    }
  } catch (error) {
    console.error(error)
    cacheLife("minutes")
    return undefined
  }
}

import { cacheLife } from "next/cache";
import type { Category, HookEntry } from "@/data/hooks";

export type Hook = {
  repo: string;
  name: string;
  category: Category;
  description: string;
  url: string;
};

type GitHubRepo = {
  description: string | null;
  html_url: string;
  archived: boolean;
};

/** Returns the hook with live GitHub data, or null if it should be hidden. */
export async function getHook(entry: HookEntry): Promise<Hook | null> {
  "use cache";

  const { repo, name, category, fallbackDescription } = entry;
  const fallback: Hook = {
    repo,
    name,
    category,
    description: fallbackDescription,
    url: `https://github.com/${repo}`,
  };
  const token = process.env.GITHUB_TOKEN;

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(5000),
    });

    if (response.status === 404) {
      console.warn(`Hiding ${repo}: not found on GitHub`);
      cacheLife("days");
      return null;
    }
    if (!response.ok) {
      throw new Error(`GitHub responded with ${response.status}`);
    }

    const data: GitHubRepo = await response.json();
    cacheLife("days");

    if (data.archived) {
      console.warn(`Hiding ${repo}: archived`);
      return null;
    }
    return {
      ...fallback,
      description: data.description?.trim() || fallbackDescription,
      url: data.html_url,
    };
  } catch (error) {
    // Temporary failure: show the curated data and try again soon.
    console.warn(`Using fallback data for ${repo}:`, error);
    cacheLife("minutes");
    return fallback;
  }
}

import { ARTICLES_DATA, Article } from "@/data/articlesData";
import { apiFetch, isBackendConfigured } from "@/lib/api-client";

export function getArticlesStatic(): Article[] {
  return ARTICLES_DATA;
}

export function getArticleBySlugStatic(slug: string): Article | undefined {
  return ARTICLES_DATA.find((a) => a.slug === slug);
}

export function getArticleCategoriesStatic(): string[] {
  const unique = Array.from(new Set(ARTICLES_DATA.map((a) => a.category)));
  return ["All", ...unique];
}

export async function fetchArticles(): Promise<Article[]> {
  if (!isBackendConfigured()) return getArticlesStatic();
  try {
    return await apiFetch<Article[]>("/articles");
  } catch {
    return getArticlesStatic();
  }
}

export async function fetchArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  if (!isBackendConfigured()) return getArticleBySlugStatic(slug);
  try {
    return await apiFetch<Article>(`/articles/${encodeURIComponent(slug)}`);
  } catch {
    return getArticleBySlugStatic(slug);
  }
}

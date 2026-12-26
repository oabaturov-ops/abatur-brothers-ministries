const API_BASE = process.env.NEXT_PUBLIC_ABATUR_API || "https://admin.abaturministry.org";

export interface BlogPostList {
  slug: string;
  titleRu: string;
  titleEn: string;
  excerptRu: string;
  excerptEn: string;
  categoryRu: string;
  categoryEn: string;
  readTime: string;
  date: string;
}

export interface BlogPost extends BlogPostList {
  contentRu: string;
  contentEn: string;
}

// Все опубликованные статьи (для списка блога)
export async function fetchPosts(): Promise<BlogPostList[]> {
  try {
    const res = await fetch(`${API_BASE}/admin/api/public/articles`, { cache: "no-store" });
    if (!res.ok) {
      console.error("fetchPosts:", res.status);
      return [];
    }
    return (await res.json()) as BlogPostList[];
  } catch (error) {
    console.error("fetchPosts error:", error);
    return [];
  }
}

// Одна статья по адресу (для страницы /blog/[slug]); previewId открывает черновик
export async function fetchPostBySlug(slug: string, previewId?: string): Promise<BlogPost | null> {
  try {
    const url = new URL(`${API_BASE}/admin/api/public/articles/${encodeURIComponent(slug)}`);
    if (previewId) url.searchParams.set("preview", previewId);
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as BlogPost;
  } catch (error) {
    console.error("fetchPostBySlug error:", error);
    return null;
  }
}
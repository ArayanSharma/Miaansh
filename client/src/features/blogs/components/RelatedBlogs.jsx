import { useImageReveal } from "@/shared/hooks/useImageReveal";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import { getRelatedBlogs } from "../api/blogApi";
import BlogCard from "./BlogCard";

export default function RelatedBlogs({ currentArticle }) {
  const { slug } = currentArticle;
  const { frameRef, revealed } = useImageReveal();
  const { data, loading, error, retry } = usePublicResource(getRelatedBlogs, slug);
  const items = data?.filter((item) => item.slug !== slug).slice(0, 3);
  if (items?.length === 2) items.push(currentArticle);
  if (!loading && !error && !items?.length) return null;

  return (
    <section className="bg-slate-50 py-12">
      <Container>
        <h2 className="mb-9 text-3xl font-bold tracking-tight text-slate-900 lg:text-[40px]">More Insights for Your Next Journey.</h2>
        {error && <ErrorState onRetry={retry}>Related articles are temporarily unavailable.</ErrorState>}
        <div ref={frameRef} data-visible={revealed} className="article-related grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy={loading}>
          {loading ? [1, 2, 3].map((key) => <div key={key} className="h-96 rounded-3xl bg-slate-200 motion-safe:animate-pulse" />)
            : items?.map((item) => <BlogCard key={item._id} article={item} related current={item.slug === slug} />)}
        </div>
      </Container>
    </section>
  );
}

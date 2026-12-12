import CTAButton from "@/shared/components/CTAButton";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Loader from "@/shared/components/Loader";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";
import BlogCard from "@/features/blogs/components/BlogCard";
import { useBlogs } from "@/features/blogs/hooks/useBlogs";

export default function BlogsSection({ content }) {
  const { data, loading, error } = useBlogs(content);
  return (
    <section className="bg-home-cyan py-10">
      <Container>
        <SectionHeading content={content} centered />
        {loading && <Loader>Loading articles…</Loader>}
        {error && <ErrorState>Articles are temporarily unavailable.</ErrorState>}
        {data && !data.items.length && <EmptyState>No articles are currently available.</EmptyState>}
        {!!data?.items.length && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((article) => <BlogCard key={article._id} article={article} />)}
          </div>
        )}
        {!!content.buttons?.length && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {content.buttons.map((button, index) => <CTAButton key={index} button={button} />)}
          </div>
        )}
      </Container>
    </section>
  );
}

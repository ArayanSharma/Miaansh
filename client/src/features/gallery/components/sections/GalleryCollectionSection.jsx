import { useRef, useState } from "react";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";
import { useGalleryCategories } from "../../hooks/useGallery";
import { useGalleryPages } from "../../hooks/useGalleryPages";
import GalleryFilters from "../GalleryFilters";
import GalleryGrid from "../GalleryGrid";
import GalleryLightbox from "../GalleryLightbox";
import GalleryLoadMore from "../GalleryLoadMore";

function GalleryResults({ category, featuredOnly }) {
  const { data, loading, error, retry, loadMore, loadingMore, failed } = useGalleryPages(category, featuredOnly);
  const [index, setIndex] = useState(null);
  const opener = useRef(null);
  const items = data?.items ?? [];

  if (error) return <ErrorState onRetry={retry}>Gallery images are temporarily unavailable.</ErrorState>;
  if (!loading && !items.length) return <EmptyState>No images are available in this category yet.</EmptyState>;

  return (
    <>
      <GalleryGrid
        editorial
        filtered={Boolean(category)}
        loading={loading}
        items={items}
        onSelect={(next, trigger) => {
          opener.current = trigger;
          setIndex(next);
        }}
      />
      <p className="sr-only" role="status">{loading ? "Loading images" : `${items.length} images loaded`}</p>
      {data?.pagination.hasNextPage && <GalleryLoadMore loading={loadingMore} failed={failed} onClick={loadMore} />}
      <GalleryLightbox items={items} index={index} opener={opener} onChange={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}

export default function GalleryCollectionSection({ content }) {
  const [category, setCategory] = useState("");
  const categories = useGalleryCategories(content.showFilters !== false);
  return (
    <Container as="section" id="gallery-grid" className="scroll-mt-5 space-y-6 pt-8 text-[#0c192b] [--container-max-width:1296px]">
      <div className="text-home-heading [&_.home-heading]:text-[clamp(1.8rem,2.8vw,2.5rem)]">
        <SectionHeading content={content} />
      </div>
      {categories.loading && <div role="status" aria-label="Loading filters" className="mx-auto h-12 w-4/5 rounded-full bg-slate-100 motion-safe:animate-pulse" />}
      {categories.error && <ErrorState onRetry={categories.retry}>Gallery filters are temporarily unavailable.</ErrorState>}
      {categories.data && <GalleryFilters editorial categories={categories.data} selected={category} onChange={setCategory} />}
      <GalleryResults key={category} category={category} featuredOnly={content.featuredOnly} />
    </Container>
  );
}

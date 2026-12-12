import { useRef, useState } from "react";
import GalleryFilters from "@/features/gallery/components/GalleryFilters";
import GalleryGrid from "@/features/gallery/components/GalleryGrid";
import GalleryLightbox from "@/features/gallery/components/GalleryLightbox";
import { useGallery, useGalleryCategories } from "@/features/gallery/hooks/useGallery";
import CTAButton from "@/shared/components/CTAButton";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Loader from "@/shared/components/Loader";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

export default function GallerySection({ content }) {
  const [category, setCategory] = useState("");
  const [index, setIndex] = useState(null);
  const opener = useRef(null);
  const categories = useGalleryCategories(content.showFilters);
  const { data, error, loading } = useGallery({ ...content, category });
  const items = data?.items.filter((item) => item.image?.url) ?? [];

  return (
    <section className="home-dark py-9">
      <Container>
        <SectionHeading content={content} centered />
        {categories.loading && <Loader>Loading gallery categories…</Loader>}
        {categories.error && <ErrorState>Gallery filters are temporarily unavailable.</ErrorState>}
        {!!categories.data?.length && (
          <div className="mt-5">
            <GalleryFilters categories={categories.data} selected={category} onChange={setCategory} />
          </div>
        )}
        <div className="mt-4" aria-busy={loading}>
          {loading && <Loader>Loading gallery images…</Loader>}
          {error && <ErrorState>Gallery images are temporarily unavailable.</ErrorState>}
          {data && !items.length && <EmptyState>No images are available for this filter.</EmptyState>}
          {!!items.length && (
            <GalleryGrid items={items} onSelect={(nextIndex, trigger) => {
              opener.current = trigger;
              setIndex(nextIndex);
            }} />
          )}
        </div>
        <GalleryLightbox items={items} index={index} opener={opener} onChange={setIndex} onClose={() => setIndex(null)} />
        {!!content.buttons?.length && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {content.buttons.map((button, buttonIndex) => <CTAButton key={buttonIndex} button={button} />)}
          </div>
        )}
      </Container>
    </section>
  );
}

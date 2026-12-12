import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

export function useSiteCarousel(options, autoplay = false) {
  const [attachViewport, api] = useEmblaCarousel(options);
  const [navigation, setNavigation] = useState({ index: 0, count: 1, progress: 1 });
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const count = api.scrollSnapList().length;
      const index = api.selectedScrollSnap();
      const slides = api.slideNodes();
      const viewportWidth = api.rootNode().getBoundingClientRect().width;
      const slideWidth = slides[0]?.getBoundingClientRect().width;
      const visible = slideWidth ? Math.max(1, Math.floor((viewportWidth + 1) / slideWidth)) : 1;
      const initial = Math.min(1, visible / (slides.length || 1));
      const progress = count > 1 ? initial + (1 - initial) * index / (count - 1) : 1;
      setNavigation({ index, count, progress });
    };
    sync();
    api.on("select", sync).on("reInit", sync).on("settle", sync);
    return () => { api.off("select", sync).off("reInit", sync).off("settle", sync); };
  }, [api]);

  useEffect(() => {
    if (!api || !autoplay || interacting || paused || navigation.count < 2) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const schedule = () => {
      window.clearInterval(timer);
      if (media.matches || document.hidden) return;
      timer = window.setInterval(() => {
        api.scrollTo((api.selectedScrollSnap() + 1) % api.scrollSnapList().length);
      }, 6500);
    };
    schedule();
    media.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      media.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [api, autoplay, interacting, paused, navigation.count]);

  const move = (direction) => {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction < 0) api?.scrollPrev(jump);
    else api?.scrollNext(jump);
  };

  const onKeyDown = (event) => {
    if (event.defaultPrevented || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };

  return { attachViewport, ...navigation, move, onKeyDown, paused, setPaused, setInteracting };
}

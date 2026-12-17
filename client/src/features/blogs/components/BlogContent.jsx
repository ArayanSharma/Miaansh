import { createElement, useMemo } from "react";
import { BriefcaseBusiness, CalendarDays, Compass, MapPin } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";

const tags = new Set("p br h2 h3 h4 h5 h6 strong b em i u s blockquote ul ol li figure figcaption hr pre code table thead tbody tr th td".split(" "));
const icons = [BriefcaseBusiness, CalendarDays, MapPin, Compass];

function renderContent(html, images) {
  const media = new Map(images.filter(Boolean).map((item) => [item._id, item]));
  // Parse in an inert template and construct only supported React elements.
  const template = document.createElement("template");
  template.innerHTML = html;

  function render(node, key) {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    const tag = node.localName;
    if (tag === "img") {
      const image = media.get(node.dataset.mediaId?.toLowerCase());
      if (!image?.url?.startsWith("https://")) return null;
      return <OptimizedImage key={key} media={image} alt={node.alt || image.altText || ""}
        sizes={node.closest('[data-layout="imageCards"]') ? "300px" : "94vw"}
        onError={(event) => { event.currentTarget.hidden = true; }} />;
    }
    if (tag === "a") {
      const href = node.getAttribute("href") || "";
      const children = Array.from(node.childNodes, render);
      if (!/^(https:\/\/|mailto:|tel:|\/(?![\\/])|#)/i.test(href) || Array.from(href).some((char) => char.charCodeAt(0) < 32)) return children;
      return <a key={key} href={href} target={node.target === "_blank" ? "_blank" : undefined} rel="noopener noreferrer">{children}</a>;
    }
    if (!tags.has(tag)) return null;
    if (tag === "br" || tag === "hr") return createElement(tag, { key });
    const props = { key };
    if (tag === "td" || tag === "th") {
      props.colSpan = node.colSpan;
      props.rowSpan = node.rowSpan;
    }
    if (tag === "ul" && ["featureGrid", "imageCards"].includes(node.dataset.layout)) props.className = node.dataset.layout;
    if (tag === "ol" && node.dataset.layout === "timeline") props.className = "timeline";
    const children = Array.from(node.childNodes, render);
    const layout = tag === "li" && node.parentElement?.dataset.layout;
    if (layout === "imageCards") {
      const photos = [];
      const copy = [];
      node.childNodes.forEach((child, index) => {
        (child.localName === "img" ? photos : copy).push(children[index]);
      });
      return <li key={key}>{photos}<div>{copy}</div></li>;
    }
    if (layout === "featureGrid") {
      const Icon = icons[key % icons.length];
      children.unshift(<Icon key="icon" aria-hidden="true" />);
    }
    return createElement(tag, props, children);
  }
  for (const title of template.content.querySelectorAll("[data-layout] > li > p:first-child")) {
    const split = title.querySelector(":scope > br");
    if (!split) continue;
    const description = document.createElement("p");
    while (split.nextSibling) description.append(split.nextSibling);
    split.remove();
    title.after(description);
  }
  return Array.from(template.content.childNodes, render);
}

export default function BlogContent({ article }) {
  const body = useMemo(() => renderContent(article.content || "", article.contentImages || []), [article]);
  return <div className="article-body">{body}</div>;
}

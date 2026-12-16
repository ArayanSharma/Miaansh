import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getBlogPath } from "@/shared/constants/routes.constants";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";
import BlogImage from "../BlogImage";
import BlogMetadata from "../BlogMetadata";

export default function RecommendedBlogsSection({ content }) {
  if (!content.articles?.length) return null;
  return (
    <Container as="section" className="pt-4 pb-8">
      <SectionHeading content={content} />
      <div className="mt-5 mb-6 h-[3px] w-16 bg-[#c6a16a]" />
      <ol className="space-y-3">
        {content.articles.map((article, index) => (
          <li key={article._id}>
            <Link to={getBlogPath(article.slug)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[20px] border border-slate-200 p-3 hover:border-home-teal sm:grid-cols-[auto_auto_1fr_auto] sm:gap-5 lg:gap-9 lg:px-6 lg:py-3.5">
              <span className="text-2xl font-bold tracking-tight lg:min-w-16 lg:text-5xl">{String(index + 1).padStart(2, "0")}</span>
              <BlogImage article={article} sizes="192px" className="h-20 w-full rounded-xl sm:w-32 lg:h-[118px] lg:w-48" />
              <div className="max-sm:col-span-full max-sm:row-start-2">
                <h3 className="text-lg leading-tight font-bold lg:text-2xl">{article.title}</h3>
                <BlogMetadata article={article} className="mt-2 text-sm text-home-muted lg:mt-6 lg:text-lg" />
              </div>
              <span className="grid size-11 place-items-center rounded-full bg-home-coral text-white group-hover:bg-home-teal lg:size-12">
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Container>
  );
}

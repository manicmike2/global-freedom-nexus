import { cn } from "@/lib/utils";
import { coverImageUrl, type Article } from "@/lib/articles";

interface ArticleCoverProps {
  article: Pick<Article, "title" | "image" | "imageAlt">;
  width: number;
  priority?: boolean;
  className?: string;
}

/**
 * Cover picture set on the article in Sanity; renders nothing when there is none.
 * Shown uncropped because these pictures often carry text up to their edges.
 */
const ArticleCover = ({ article, width, priority = false, className }: ArticleCoverProps) => {
  if (!article.image) return null;
  // Sanity asset URLs end in "-<width>x<height>.<ext>"; used to reserve space while loading.
  const size = article.image.match(/-(\d+)x(\d+)\.\w+$/);
  return (
    <img
      src={coverImageUrl(article.image, width)}
      alt={article.imageAlt || article.title}
      className={cn("block w-full h-auto", className)}
      loading={priority ? "eager" : "lazy"}
      width={size ? Number(size[1]) : undefined}
      height={size ? Number(size[2]) : undefined}
    />
  );
};

export default ArticleCover;

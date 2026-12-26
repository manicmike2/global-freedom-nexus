import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  // The page already has its title as the only h1.
  h1: ({ children }) => <h2 className="font-serif text-2xl lg:text-3xl text-foreground mt-12 mb-4">{children}</h2>,
  h2: ({ children }) => <h2 className="font-serif text-2xl lg:text-3xl text-foreground mt-12 mb-4">{children}</h2>,
  h3: ({ children }) => <h3 className="font-serif text-xl text-foreground mt-8 mb-3">{children}</h3>,
  h4: ({ children }) => <h4 className="font-serif text-lg text-foreground mt-6 mb-2">{children}</h4>,
  p: ({ children }) => <p className="text-muted-foreground text-sm leading-relaxed my-4">{children}</p>,
  strong: ({ children }) => <strong className="text-foreground">{children}</strong>,
  ul: ({ children }) => <ul className="list-disc marker:text-primary space-y-2 my-4 pl-6 text-muted-foreground text-sm leading-relaxed">{children}</ul>,
  ol: ({ children, start }) => <ol start={start} className="list-decimal marker:text-primary space-y-2 my-4 pl-6 text-muted-foreground text-sm leading-relaxed">{children}</ol>,
  blockquote: ({ children }) => <blockquote className="border-l-2 border-primary/40 pl-6 my-6 italic">{children}</blockquote>,
  hr: () => <hr className="my-10 border-border" />,
  a: ({ href, children }) => {
    const external = /^https?:/i.test(href ?? "");
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-primary underline underline-offset-4">
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" className="w-full h-auto my-8" />,
  table: ({ children }) => (
    <div className="overflow-x-auto my-8" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="w-full text-sm border border-border">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-card">{children}</thead>,
  th: ({ children }) => <th scope="col" className="px-4 py-3 text-left font-semibold text-foreground border-b border-border">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 text-muted-foreground border-b border-border">{children}</td>,
};

/** Renders article text from Sanity. Any HTML in the text is dropped, never executed. */
const ArticleBody = ({ content, title }: { content: string; title: string }) => {
  // Articles pasted into Studio often repeat their own title as the first line.
  const firstLine = content.trimStart().match(/^#\s+(.+)/);
  const repeatsTitle = firstLine?.[1].trim().toLowerCase() === title.trim().toLowerCase();
  const body = repeatsTitle ? content.trimStart().slice(firstLine![0].length) : content;
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
      {body}
    </Markdown>
  );
};

export default ArticleBody;

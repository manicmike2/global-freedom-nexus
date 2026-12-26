import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTAButton from "@/components/CTAButton";
import PageSEO from "@/components/PageSEO";
import ArticleBody from "@/components/ArticleBody";
import ArticleCover from "@/components/ArticleCover";
import { getArticleBySlug, articles, coverImageUrl } from "@/lib/articles";
import { ArrowLeft } from "lucide-react";

const Article = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) return <Navigate to="/insights" replace />;

  const related = articles.filter((a) => a.cluster === article.cluster && a.slug !== article.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <PageSEO
        title={`${article.title} | GFC`}
        description={article.excerpt}
        canonical={`https://www.globalfreedomcapital.com/insights/${article.slug}`}
        image={article.image ? coverImageUrl(article.image, 1200, "jpg") : undefined}
      />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">

      <article className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link to="/insights" className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-primary hover:text-primary/80 transition-colors mb-8">
              <ArrowLeft size={14} /> Back to Insights
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-primary">{article.category}</span>
              <span className="text-[10px] text-muted-foreground">·</span>
              <span className="text-[10px] text-muted-foreground">{article.readTime} read</span>
              <span className="text-[10px] text-muted-foreground">·</span>
              <span className="text-[10px] text-muted-foreground">{article.date}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.15] mb-8">
              {article.title}
            </h1>

            <p className="text-muted-foreground text-base leading-relaxed mb-12 pb-8 border-b border-border">
              {article.excerpt}
            </p>

            <ArticleCover article={article} width={1200} priority className="mb-12 border border-border" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose-custom"
          >
            <ArticleBody content={article.content} title={article.title} />
          </motion.div>

          {/* CTA */}
          <div className="mt-16 p-8 bg-card border border-border text-center">
            <h3 className="font-serif text-xl text-foreground mb-3">Ready to Explore Your Options?</h3>
            <p className="text-sm text-muted-foreground mb-6">Schedule a confidential consultation with our advisory team.</p>
            <CTAButton to="/contact" variant="primary">Book a Consultation</CTAButton>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-16 bg-card/30 border-t border-border">
          <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
            <span className="text-xs tracking-[0.3em] uppercase text-primary mb-6 block">Related Insights</span>
            <div className="space-y-4">
              {related.map((a, i) => (
                <Link key={i} to={`/insights/${a.slug}`} className="group block p-5 border border-border hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-primary">{a.category}</span>
                    <span className="text-[10px] text-muted-foreground">· {a.readTime}</span>
                  </div>
                  <h4 className="font-serif text-base text-foreground group-hover:text-primary transition-colors">{a.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      </main>
      <Footer />
    </div>
  );
};

export default Article;

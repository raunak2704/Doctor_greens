import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ArticleSvgCover } from '../components/benefits/BenefitsIllustrations';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useDocumentTitle(
    article ? article.title : 'Article Not Found',
    article ? article.excerpt : 'Requested botanical article could not be found.'
  );

  if (!article) {
    return (
      <section className="py-16 sm:py-24 bg-cream flex-1 flex items-center">
        <Container width="narrow">
          <div className="bg-white border border-forest/10 rounded-2xl p-8 text-center shadow-sm">
            <h1 className="font-serif text-3xl font-bold text-forest mb-3">
              Article Not Found
            </h1>
            <p className="font-sans text-sm text-charcoal-muted mb-6">
              The article you requested could not be found.
            </p>
            <Button to={ROUTES.BENEFITS} variant="primary" size="md">
              Back to The Honest Moringa Guide
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="flex flex-col w-full py-10 sm:py-14 bg-cream flex-1">
      <Container width="narrow">
        <Breadcrumbs
          items={[
            { label: 'Benefits', to: ROUTES.BENEFITS },
            { label: article.title },
          ]}
        />

        <article className="bg-white border border-forest/10 rounded-2xl overflow-hidden shadow-card">
          <div className="aspect-[3/2] bg-cream-surface border-b border-forest/10 overflow-hidden p-4 sm:p-6 flex items-center justify-center">
            <ArticleSvgCover coverKey={article.coverKey} className="w-full h-full max-h-72 object-contain" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-charcoal-muted">
              <Badge variant="default" size="sm">
                {article.category}
              </Badge>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight mb-4">
              {article.title}
            </h1>

            <p className="font-sans text-base text-charcoal-muted leading-relaxed mb-8 pb-6 border-b border-forest/10">
              {article.excerpt}
            </p>

            <div className="space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-2xl font-bold text-forest mb-3">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 30)}
                      className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed mb-3"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 mt-3 pl-5 text-sm sm:text-base text-charcoal-muted">
                      {section.bullets.map((b) => (
                        <li key={b} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div
              role="note"
              className="mt-8 p-4 rounded-xl bg-cream-surface border border-forest/10 flex items-start gap-2.5 text-xs text-charcoal-muted"
            >
              <AlertCircle className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
              <span>{article.disclaimer}</span>
            </div>

            <div className="mt-8 pt-6 border-t border-forest/10 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={ROUTES.BENEFITS}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-primary-green"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Guide</span>
              </Link>

              <Button
                to={ROUTES.PRODUCT_MORINGA}
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="end"
              >
                View Moringa Tablets
              </Button>
            </div>
          </div>
        </article>

        {/* More Articles */}
        <div className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-forest mb-4">More in Reading Corner</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/benefits/${rel.slug}`}
                className="bg-white border border-forest/10 rounded-xl p-5 hover:border-forest/30 transition-colors shadow-xs"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-green block mb-1">
                  {rel.category} · {rel.readTime}
                </span>
                <h3 className="font-serif text-lg font-bold text-forest m-0">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

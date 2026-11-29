import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQ_CATEGORIES, FAQS, type FaqCategory } from '../data/faqs';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

export const FaqsPage: React.FC = () => {
  useDocumentTitle(
    'FAQs & Help Centre',
    'Frequently asked questions about Doctor Greens Moringa Tablets, dosage, delivery across India, returns, payments, and privacy.'
  );

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, selectedCategory]);

  const groupedCategories = useMemo(() => {
    const cats = selectedCategory === 'All' ? FAQ_CATEGORIES : [selectedCategory];
    return cats
      .map((cat) => ({
        category: cat,
        items: filteredFaqs.filter((f) => f.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredFaqs, selectedCategory]);

  return (
    <div className="flex flex-col w-full bg-cream flex-1">
      <section className="py-12 sm:py-16 bg-cream-surface border-b border-forest/10">
        <Container width="wide">
          <Breadcrumbs items={[{ label: 'FAQs' }]} />
          <div className="max-w-2xl">
            <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-3">
              Help Centre
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight mb-4">
              Frequently Asked Questions
            </h1>
            <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed m-0">
              Search or pick a topic to find answers about Doctor Greens Moringa Tablets, orders, shipping, returns, payments, and privacy.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container width="standard">
          {/* Search & Category Tabs */}
          <div className="bg-white border border-forest/10 rounded-2xl p-5 sm:p-6 shadow-xs mb-8 space-y-4">
            <Input
              aria-label="Search FAQs"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. dosage, delivery, refund, FSSAI)..."
              icon={<Search className="w-4 h-4" aria-hidden="true" />}
            />

            <div className="flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
              {(['All', ...FAQ_CATEGORIES] as const).map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-forest text-white border-forest'
                        : 'bg-cream-surface text-forest border-forest/15 hover:border-forest/40'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped FAQ Accordions */}
          {groupedCategories.length === 0 ? (
            <div className="bg-white border border-forest/10 rounded-2xl p-8 text-center shadow-xs">
              <p className="font-serif text-2xl font-bold text-forest mb-2">
                No matching question found
              </p>
              <p className="font-sans text-sm text-charcoal-muted mb-5">
                Please contact us and our team will be glad to help.
              </p>
              <Button to={ROUTES.CONTACT} variant="primary" size="md">
                Contact Us
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {groupedCategories.map((group) => (
                <section key={group.category} aria-label={`${group.category} FAQs`}>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-4">
                    {group.category}
                  </h2>
                  <div className="space-y-3">
                    {group.items.map((faq) => {
                      const isOpen = openId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className="bg-white border border-forest/10 rounded-xl overflow-hidden shadow-xs"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : faq.id)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-cream-surface/60 transition-colors"
                          >
                            <span className="font-serif text-lg sm:text-xl font-bold text-forest">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 pt-1 text-sm text-charcoal-muted leading-relaxed border-t border-forest/5">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Still Have Questions */}
          <div className="mt-10 bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <h2 className="font-serif text-2xl font-bold text-forest mb-1">
                Still have a question?
              </h2>
              <p className="font-sans text-sm text-charcoal-muted m-0">
                Write to our team or review our Shipping, Returns, and Privacy policies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to={ROUTES.SHIPPING_RETURNS} variant="outline" size="md">
                Shipping Policy
              </Button>
              <Button to={ROUTES.CONTACT} variant="primary" size="md">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

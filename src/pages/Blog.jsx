import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';
import { BlogArchiveCard } from '../components/sections/BlogSection';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import OnAirBadge from '../components/ui/OnAirBadge';
import NewsPageShell from '../components/layout/NewsPageShell';
import BlogPageSidebar from '../components/sections/BlogPageSidebar';
import { filterBlogPosts } from '../utils/blog';
import { BLOG_CATEGORY_DEFS, matchesBlogCategory } from '../utils/blogCategories';

export default function Blog() {
  const [query, setQuery] = useState('');
  const resultsRef = useRef(null);

  const categories = useMemo(
    () =>
      BLOG_CATEGORY_DEFS.map((cat) => ({
        id: cat.id,
        label: cat.label,
        count: BLOG_POSTS.filter((post) => matchesBlogCategory(post, cat)).length,
      })).filter((cat) => cat.count > 0),
    [],
  );

  const [selected, setSelected] = useState(() => categories.map((c) => c.id));

  const allSelected = selected.length === categories.length;

  const toggleCategory = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  const toggleAll = () =>
    setSelected((prev) => (prev.length === categories.length ? [] : categories.map((c) => c.id)));

  const filteredPosts = useMemo(() => {
    const selectedDefs = BLOG_CATEGORY_DEFS.filter((c) => selected.includes(c.id));
    const byCategory = allSelected
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => selectedDefs.some((c) => matchesBlogCategory(post, c)));
    return filterBlogPosts(byCategory, query);
  }, [query, selected, allSelected]);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const isFiltering = isSearching || !allSelected;

  useEffect(() => {
    if (!isSearching || !resultsRef.current) return;
    resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [trimmedQuery, filteredPosts.length, isSearching]);

  return (
    <NewsPageShell
      className="news-page--blog"
      asideLabel="Search and related reading"
      main={
        <>
          <section className="blog-page__hero" aria-label="The Blog">
            <div className="blog-page__hero-inner">
              <div className="blog-page__hero-row">
                <p className="blog-page__breadcrumb">
                  <Link to="/">Home</Link> / Blog
                </p>
                <OnAirBadge label="Editorial" />
              </div>
              <div className="blog-page__hero-content">
                <h1>Columns &amp; Commentary</h1>
                <p className="blog-page__subtitle">
                  Columns on media history, radio, and Northeast India.
                </p>
              </div>
              <p className="blog-page__meta">
                <span>{BLOG_POSTS.length} articles</span>
              </p>
            </div>
          </section>

          <section
            ref={resultsRef}
            id="blog-results"
            className="blog-page__feed"
            aria-label="All articles"
            aria-live="polite"
          >
            {isFiltering && (
              <p className="blog-page__results-label">
                {filteredPosts.length} article{filteredPosts.length === 1 ? '' : 's'}
                {isSearching ? ' found' : ''}
              </p>
            )}
            {filteredPosts.length > 0 ? (
              <div className="blog-page__grid">
                {filteredPosts.map((post, i) =>
                  isFiltering ? (
                    <BlogArchiveCard key={post.slug} post={post} />
                  ) : (
                    <AnimateOnScroll key={post.slug} variant="up" delay={i * 50}>
                      <BlogArchiveCard post={post} />
                    </AnimateOnScroll>
                  ),
                )}
              </div>
            ) : (
              <p className="blog-feed-empty">
                No articles {trimmedQuery ? <>match <strong>&ldquo;{trimmedQuery}&rdquo;</strong></> : 'in this category'}. Try another {trimmedQuery ? 'title or keyword' : 'category'}.
              </p>
            )}
          </section>
        </>
      }
      aside={
        <BlogPageSidebar
          query={query}
          onQueryChange={setQuery}
          resultCount={filteredPosts.length}
          categories={categories}
          selectedCategories={selected}
          onToggleCategory={toggleCategory}
          onToggleAllCategories={toggleAll}
          totalCount={BLOG_POSTS.length}
          allLabel="All Articles"
        />
      }
    />
  );
}

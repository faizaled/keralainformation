import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs from "./Breadcrumbs";
import TableOfContents from "./TableOfContents";
import AdsenseBanner from "./AdsenseBanner";
import AdsenseSidebar from "./AdsenseSidebar";
import AdsenseBottom from "./AdsenseBottom";
import RelatedGuides from "./RelatedGuides";
import PrevNextGuides from "./PrevNextGuides";

type Heading = {
  text: string;
  id: string;
};

type Props = {
  title: string;
  description?: string;
  category?: string;
  categorySlug?: string;
  slug: string;
  updated?: string;
  readTime?: string;
  headings?: Heading[];
  children: React.ReactNode;
};

export default function ArticleLayout({
  title,
  description,
  category,
  categorySlug,
  slug,
  updated,
  readTime,
  headings = [],
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid xl:grid-cols-12 gap-8">
        <article className="xl:col-span-9 bg-white rounded-2xl shadow-sm border p-6 sm:p-8 lg:p-10">
          <Breadcrumbs
            category={category}
            categorySlug={categorySlug}
            title={title}
          />

          {category && (
            <p className="text-sm font-semibold text-teal-700 mb-3">
              {category}
            </p>
          )}

          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-950">
            {title}
          </h1>

          {description && (
            <p className="text-lg text-slate-600 mb-3">{description}</p>
          )}

          <p className="text-sm text-slate-400 mb-8">
            {updated && <>Last updated: {updated}</>}
            {updated && readTime && <> • </>}
            {readTime && <>{readTime}</>}
          </p>

          <AdsenseBanner />

          <div className="mt-8">
            <TableOfContents headings={headings} />
            {children}
          </div>

          <PrevNextGuides currentSlug={slug} />

          <div className="mt-10">
            <AdsenseBottom />
          </div>
        </article>

        <aside className="xl:col-span-3 space-y-6">
          <div className="sticky top-6 space-y-6">
            <AdsenseSidebar />

            <RelatedGuides
              currentSlug={slug}
              categorySlug={categorySlug}
            />

            <AdsenseSidebar />
          </div>
        </aside>
      </div>

      <Footer />
    </main>
  );
}
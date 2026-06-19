import type { Metadata } from "next";
import ArticleLayout from "@/components/ArticleLayout";
import OfficialResources from "@/components/OfficialResources";
import { articles } from "@/lib/articles";
import { getServiceBySlug } from "@/lib/content";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Service Guide | KeralaInformation.com",
      description:
        "Find official information and step-by-step guides for Kerala government services.",
      alternates: {
        canonical: `https://keralainformation.com/services/${slug}`,
      },
      openGraph: {
        title: "Service Guide",
        description:
          "Find official information and step-by-step guides for Kerala government services.",
        url: `https://keralainformation.com/services/${slug}`,
        siteName: "KeralaInformation.com",
        type: "article",
      },
    };
  }

  return {
    title: `${article.title} | KeralaInformation.com`,
    description: article.description,
    alternates: {
      canonical: `https://keralainformation.com/services/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://keralainformation.com/services/${slug}`,
      siteName: "KeralaInformation.com",
      type: "article",
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  const article = articles.find((item) => item.slug === slug);

  const articleJsonLd = article
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.description,
        dateModified: service.frontmatter.updated || new Date().toISOString(),
        author: {
          "@type": "Organization",
          name: "KeralaInformation.com",
        },
        publisher: {
          "@type": "Organization",
          name: "KeralaInformation.com",
        },
      }
    : null;

  const breadcrumbJsonLd = article
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://keralainformation.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: article.category,
            item: `https://keralainformation.com/categories/${service.frontmatter.categorySlug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `https://keralainformation.com/services/${slug}`,
          },
        ],
      }
    : null;

  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <ArticleLayout
        title={String(service.frontmatter.title)}
        description={String(service.frontmatter.description || "")}
        category={String(service.frontmatter.category || "")}
        categorySlug={String(service.frontmatter.categorySlug || "")}
        slug={slug}
        updated={service.formattedDate}
        readTime={service.readTime}
        headings={service.headings}
      >
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: service.contentHtml }}
        />

        <OfficialResources
          resources={[
            {
              title: "Kerala eDistrict Portal",
              url: "https://edistrict.kerala.gov.in",
            },
            {
              title: "Akshaya Kerala",
              url: "https://akshaya.kerala.gov.in",
            },
          ]}
        />
      </ArticleLayout>
    </>
  );
}
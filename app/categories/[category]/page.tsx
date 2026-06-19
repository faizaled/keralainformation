import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { categories } from "@/lib/categories";
import { articles } from "@/lib/articles";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  const categoryData = categories.find((item) => item.slug === category);

  const services = articles.filter(
    (article) => article.categorySlug === category
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="bg-teal-700 text-white py-14">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-teal-100 mb-3">
            Kerala Information Portal
          </p>

          <h1 className="text-4xl font-bold mb-4">
            {categoryData?.title || "Category"}
          </h1>

          <p className="max-w-3xl text-teal-50">
            {categoryData?.description ||
              "Useful Kerala service guides and information."}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">
          Guides in this Category
        </h2>

        {services.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                category={service.category}
                description={service.description}
                slug={service.slug}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border rounded-xl p-8 text-slate-500">
            Guides are being added to this category.
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
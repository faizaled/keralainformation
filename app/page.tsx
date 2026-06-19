import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PopularServices from "@/components/PopularServices";
import CategoryCard from "@/components/CategoryCard";
import ServiceCard from "@/components/ServiceCard";
import Footer from "@/components/Footer";
import { categories } from "@/lib/categories";
import { popularServices } from "@/lib/services";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="bg-amber-100 text-amber-900 py-3 text-center text-sm font-medium">
        🚧 KeralaInformation.com is being rebuilt. Full guides and service pages are being added.
      </div>

      <Header />
      <Hero />
      <PopularServices />

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold mb-8">
          Featured Kerala Guides
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {popularServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              category={service.category}
              description={service.description}
              slug={service.slug}
            />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold mb-8">
          Browse by Category
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              title={category.title}
              description={category.description}
              slug={category.slug}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
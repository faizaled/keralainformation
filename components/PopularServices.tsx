import Link from "next/link";
import { articles } from "@/lib/articles";

const featuredSlugs = [
  "income-certificate-kerala",
  "legal-heir-certificate-kerala",
  "encumbrance-certificate-kerala",
  "fair-value-kerala",
  "land-tax-kerala",
  "property-registration-kerala",
  "building-permit-kerala",
  "trade-license-kerala",
];

export default function PopularServices() {
  const services = featuredSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter(
      (service): service is (typeof articles)[number] => service !== undefined,
    );

  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <h2 className="text-3xl font-bold mb-8">Popular Services</h2>

      <div className="grid md:grid-cols-4 gap-4">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="block bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="font-semibold">{service.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{service.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
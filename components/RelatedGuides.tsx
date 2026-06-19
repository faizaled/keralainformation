import Link from "next/link";
import { popularServices } from "@/lib/services";

type Props = {
  currentSlug: string;
  categorySlug?: string;
};

export default function RelatedGuides({
  currentSlug,
  categorySlug,
}: Props) {
  const relatedGuides = popularServices
    .filter(
      (service) =>
        service.slug !== currentSlug &&
        service.categorySlug === categorySlug
    )
    .slice(0, 6);

  if (!relatedGuides.length) {
    return (
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-3">Related Guides</h3>
        <p className="text-sm text-slate-500">
          More related guides are being added.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm">
      <h3 className="font-bold text-lg mb-4">Related Guides</h3>

      <ul className="space-y-3 text-sm">
        {relatedGuides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/services/${guide.slug}`}
              className="text-slate-600 hover:text-teal-700 hover:underline"
            >
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
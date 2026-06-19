import Link from "next/link";
import { popularServices } from "@/lib/services";

type Props = {
  currentSlug: string;
};

export default function PrevNextGuides({ currentSlug }: Props) {
  const currentIndex = popularServices.findIndex(
    (service) => service.slug === currentSlug
  );

  if (currentIndex === -1) return null;

  const previous = popularServices[currentIndex - 1];
  const next = popularServices[currentIndex + 1];

  return (
    <div className="grid md:grid-cols-2 gap-4 mt-10">
      {previous ? (
        <Link
          href={`/services/${previous.slug}`}
          className="border rounded-2xl p-5 bg-slate-50 hover:bg-white hover:shadow-sm transition"
        >
          <p className="text-sm text-slate-500 mb-2">← Previous Guide</p>
          <h3 className="font-bold text-slate-900">{previous.title}</h3>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/services/${next.slug}`}
          className="border rounded-2xl p-5 bg-slate-50 hover:bg-white hover:shadow-sm transition text-right"
        >
          <p className="text-sm text-slate-500 mb-2">Next Guide →</p>
          <h3 className="font-bold text-slate-900">{next.title}</h3>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
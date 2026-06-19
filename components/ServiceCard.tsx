import Link from "next/link";

type Props = {
  title: string;
  category: string;
  description: string;
  slug?: string;
};

export default function ServiceCard({
  title,
  category,
  description,
  slug,
}: Props) {
  const href = slug ? `/services/${slug}` : "#";

  return (
    <Link
      href={href}
      className="block bg-white border rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
    >
      <p className="text-xs text-teal-700 font-semibold mb-2">
        {category}
      </p>

      <h3 className="font-bold text-lg mb-2 text-slate-900">
        {title}
      </h3>

      <p className="text-sm text-gray-600">
        {description}
      </p>

      <p className="text-sm text-teal-700 font-semibold mt-4">
        Read guide →
      </p>
    </Link>
  );
}
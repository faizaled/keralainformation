import Link from "next/link";

type Props = {
  title: string;
  description: string;
  slug?: string;
};

export default function CategoryCard({ title, description, slug }: Props) {
  const href = slug ? `/categories/${slug}` : "#";

  return (
    <Link
      href={href}
      className="block rounded-xl border p-6 shadow-sm bg-white hover:shadow-md hover:-translate-y-1 transition"
    >
      <h3 className="text-xl font-semibold mb-2 text-slate-900">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>

      <p className="text-sm text-teal-700 font-semibold mt-4">
        View guides →
      </p>
    </Link>
  );
}
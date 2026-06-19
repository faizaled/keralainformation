import Link from "next/link";

type Props = {
  category?: string;
  categorySlug?: string;
  title: string;
};

export default function Breadcrumbs({
  category,
  categorySlug,
  title,
}: Props) {
  return (
    <nav className="text-sm text-slate-500 mb-6">
      <Link href="/" className="hover:text-slate-700">
        Home
      </Link>
      <span className="mx-2">›</span>

      {category && categorySlug && (
        <>
          <Link href={`/categories/${categorySlug}`} className="hover:text-slate-700">
            {category}
          </Link>
          <span className="mx-2">›</span>
        </>
      )}

      <span className="text-slate-700 font-medium">{title}</span>
    </nav>
  );
}
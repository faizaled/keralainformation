import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <div>
          <Link href="/">
            <div className="text-2xl font-bold text-teal-700 cursor-pointer">
              KeralaInformation.com
            </div>
          </Link>

          <div className="text-sm text-gray-500">
            Kerala Government & Public Service Guides
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
          <Link
            href="/categories/certificates"
            className="hover:text-teal-700"
          >
            Certificates
          </Link>

          <Link
            href="/categories/land-property"
            className="hover:text-teal-700"
          >
            Land & Property
          </Link>

          <Link
            href="/categories/business-services"
            className="hover:text-teal-700"
          >
            Business
          </Link>

          <Link
            href="/categories/nri-services"
            className="hover:text-teal-700"
          >
            NRI
          </Link>

          <Link
            href="/categories/farming"
            className="hover:text-teal-700"
          >
            Farming
          </Link>
        </nav>
      </div>
    </header>
  );
}
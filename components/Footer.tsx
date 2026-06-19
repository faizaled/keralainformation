import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-3">
            KeralaInformation.com
          </h3>
          <p className="text-sm">
            Independent information portal for Kerala government services,
            property, business, NRI and farming guides.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/categories/certificates">Certificates</Link></li>
            <li><Link href="/categories/land-property">Land & Property</Link></li>
            <li><Link href="/categories/business-services">Business Services</Link></li>
            <li><Link href="/categories/nri-services">NRI Services</Link></li>
            <li><Link href="/categories/farming">Farming Information</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Website</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 text-center text-xs text-slate-500 py-4">
        © 2026 KeralaInformation.com. Not an official government website.
      </div>
    </footer>
  );
}
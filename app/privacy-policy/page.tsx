import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-4">
          KeralaInformation.com respects your privacy and is committed to
          protecting any information collected through the website.
        </p>

        <p className="mb-4">
          We may use analytics tools and advertising services to improve user
          experience and support website operations.
        </p>

        <p>
          By using this website, you agree to this privacy policy.
        </p>
      </div>

      <Footer />
    </main>
  );
}
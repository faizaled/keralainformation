import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

        <p className="mb-4">
          For corrections, suggestions or feedback regarding the information
          published on KeralaInformation.com, please contact us.
        </p>

        <p>
          Email: info@keralainformation.com
        </p>
      </div>

      <Footer />
    </main>
  );
}
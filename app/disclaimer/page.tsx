import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">Disclaimer</h1>

        <p className="mb-4">
          The information provided on KeralaInformation.com is for general
          informational purposes only.
        </p>

        <p className="mb-4">
          While we strive to keep information accurate and up to date,
          procedures and regulations may change over time.
        </p>

        <p>
          Users should verify critical information through official government
          sources before making decisions.
        </p>
      </div>

      <Footer />
    </main>
  );
}
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6">About KeralaInformation.com</h1>

        <p className="mb-4">
          KeralaInformation.com is an independent information portal providing
          guides and resources related to Kerala government services, land and
          property matters, registrations, business services, NRI services and farming.
        </p>

        <p className="mb-4">
          Our aim is to simplify complex procedures and help residents, NRIs,
          entrepreneurs and farmers access reliable information in one place.
        </p>

        <p>
          We are not affiliated with any government department. Official
          government resources are referenced where appropriate.
        </p>
      </div>

      <Footer />
    </main>
  );
}
import SearchBox from "@/components/SearchBox";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-teal-700 to-emerald-700 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <p className="mb-4 text-teal-100 font-medium">
          Kerala’s Practical Information Portal
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Kerala Information Portal
        </h1>

        <p className="max-w-3xl mx-auto text-lg text-teal-50 mb-8">
          Guides for Government Services, Land Records,
          Property Registration, Certificates, Business Licenses,
          NRI Services and Farming Information.
        </p>

        <div className="max-w-2xl mx-auto">
          <SearchBox />
        </div>
      </div>
    </section>
  );
}
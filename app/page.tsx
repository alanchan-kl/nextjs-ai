import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB]">
      <main className="flex flex-col items-center justify-center gap-8 px-6 py-12 text-center">
        <div className="text-6xl mb-4">⚽🏀🎾</div>
        
        <div>
          <h1 className="text-5xl font-bold text-[#171717] mb-4 leading-tight">
            SportConnect
          </h1>
          <p className="text-xl text-[#737373] max-w-2xl leading-relaxed">
            Discover and join sports events happening near you. Connect with local sports enthusiasts and stay active.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            href="/events"
            className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-[#2563EB] text-white font-medium text-base hover:bg-[#1D4ED8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-50"
          >
            Discover Events
          </Link>
          
          <a
            href="#features"
            className="inline-flex items-center justify-center h-12 px-8 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] text-[#171717] font-medium text-base hover:bg-[#F3F4F6] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-50"
          >
            Learn More
          </a>
        </div>

        <div id="features" className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
          <div className="p-6 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF]">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="text-lg font-semibold text-[#171717] mb-2">Find Nearby Events</h3>
            <p className="text-sm text-[#737373]">
              Discover sports events happening near your location with real-time distance calculations.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF]">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="text-lg font-semibold text-[#171717] mb-2">Connect with Others</h3>
            <p className="text-sm text-[#737373]">
              Join events and meet other sports enthusiasts in your community.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF]">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-lg font-semibold text-[#171717] mb-2">All Skill Levels</h3>
            <p className="text-sm text-[#737373]">
              Whether you're a beginner or advanced, find events that match your skill level.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

interface HeroSectionProps {
  stats?: {
    totalItems: number;
    completedItems: number;
    completionRate: number;
  };
}

export default function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section className="relative h-96 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=800')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-white max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Adventure Awaits</h2>
          <p className="text-xl mb-8 text-gray-200">
            Create, track, and conquer your ultimate bucket list of travels and adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-white rounded-full px-8 py-3 text-slate-800 font-medium">
              {stats?.totalItems || 0} Adventures Planned
            </div>
            <div className="bg-forest rounded-full px-8 py-3 text-white font-medium">
              {stats?.completedItems || 0} Dreams Achieved
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

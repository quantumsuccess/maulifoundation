export function HappinessMattersSection() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px]">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-900">
        <div className="absolute inset-0 bg-black/40" />
        {/* Placeholder for happiness image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/10 text-4xl">HAPPINESS</div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <p className="text-sm text-gray-300 mb-4 self-start ml-4 md:ml-8">
          Latest Updates
        </p>
        <h2 className="text-5xl md:text-7xl font-bold text-white text-center">
          HAPPINESS MATTERS
        </h2>
      </div>
    </section>
  )
}



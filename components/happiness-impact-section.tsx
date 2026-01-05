import Image from "next/image"

export function HappinessImpactSection() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ngo02.jpeg"
          alt="Education Matters - Community Impact"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      
      {/* Overlay Text */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <h2 className="text-5xl md:text-7xl font-bold text-white text-center px-4">
          EDUCATION MATTERS
        </h2>
      </div>
    </section>
  )
}


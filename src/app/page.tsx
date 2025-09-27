import InfiniteGallery from "@/app/components/InfiniteGallery"

export default function Home() {
  const sampleImages = [
    { src: "/1.webp", alt: "Image 1" },
    { src: "/2.webp", alt: "Image 2" },
    { src: "/3.webp", alt: "Image 3" },
    { src: "/4.webp", alt: "Image 4" },
    { src: "/5.png", alt: "Image 5" },
    { src: "/6.jpg", alt: "Image 6" },
    { src: "/7.jpg", alt: "Image 7" },
    { src: "/8.webp", alt: "Image 8" },
  ]

  return (
    <main className="min-h-screen ">
      <InfiniteGallery
        images={sampleImages}
        speed={1.2}
        zSpacing={3}
        visibleCount={12}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full rounded-lg overflow-hidden"
      />
      <div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3 mix-blend-exclusion text-white">
        <div>
          <h1 className="font-serif text-4xl md:text-7xl tracking-tight">
            <span className="italic">dream</span> & reality
          </h1>
          <p className="font-mono text-sm md:text-base mt-6 opacity-80 max-w-2xl mx-auto leading-relaxed">
            A community of tinkerers, makers & students working towards mapping and empowering people who share a
            passion to innovate.
            <br />
            <span className="text-xs md:text-sm opacity-60 mt-2 block">TinkerHub Space Carnival • Coming Soon</span>
          </p>
        </div>
      </div>

      <div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold">
        <p>Navigate through innovation • Use mouse wheel, arrows, or touch</p>
        <p className=" opacity-60">Experience resumes after 3 seconds • Join the carnival of makers</p>
      </div>
    </main>
  )
}

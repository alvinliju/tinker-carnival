"use client"
import InfiniteGallery from "@/components/InfiniteGallery"
import { useState, useEffect } from "react"
import { LayoutGroup, motion } from "motion/react"
import TextRotate from "@/components/fancy/text/text-rotate"

export default function Home() {
  const [glowPulse, setGlowPulse] = useState(false)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowPulse(prev => !prev)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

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
    <main className="min-h-screen overflow-hidden">
      <InfiniteGallery
        images={sampleImages}
        speed={1.2}
        zSpacing={3}
        visibleCount={12}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full rounded-lg overflow-hidden"
      />
      
      <div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3">
        <div className="relative">
          {/* Main title with carnival flair */}
          <LayoutGroup>
            <motion.h1 className="font-serif text-4xl md:text-7xl tracking-tight text-white mix-blend-exclusion opacity-80 relative flex items-center justify-center whitespace-pre" layout>
              <motion.span 
                className="italic" 
                layout
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              >
                build{" "}
              </motion.span>
              
              <TextRotate 
                texts={[      
                  "futures",
                  "dreams",
                  "chaos",
                  "legends"
                ]}
                mainClassName="italic text-white overflow-hidden justify-center "
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2500}
              />
              
              {/* Floating carnival elements */}
              <div className="absolute -top-12 -right-12 text-2xl animate-bounce delay-300 drop-shadow-lg transform rotate-12">🎪</div>
              <div className="absolute -bottom-8 -left-12 text-xl animate-bounce delay-700 drop-shadow-lg transform -rotate-12">🎨</div>
              <div className="absolute -top-6 left-3/4 text-lg animate-bounce delay-1000 drop-shadow-lg transform rotate-45">⚡</div>
            </motion.h1>
          </LayoutGroup>
          
          <p className="font-mono text-sm md:text-base mt-6 opacity-80 max-w-2xl mx-auto leading-relaxed text-white mix-blend-exclusion">
            A community of tinkerers, makers & students working towards mapping and empowering people who share a
            passion to innovate.
          </p>
          
          {/* Coming Soon with carnival energy */}
          <div className="mt-8 relative">
            <div className={`inline-block transform transition-all duration-1000 ${glowPulse ? 'scale-110' : 'scale-100'}`}>
              <div className="relative">
                {/* Neon glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-pink-500 via-yellow-500 to-cyan-500 rounded-full blur-lg opacity-60 transition-opacity duration-1000 ${glowPulse ? 'opacity-80' : 'opacity-40'}`}></div>
                
                {/* Main badge */}
                <div className="relative bg-black/90 backdrop-blur-sm border border-yellow-400/60 px-4 py-2 rounded-md transform -rotate-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm animate-spin drop-shadow-lg">🎡</span>
                    <span className="font-mono font-bold text-white tracking-wider text-sm">
                      CARNIVAL • COMING SOON
                    </span>
                    <span className="text-sm animate-pulse drop-shadow-lg">✨</span>
                  </div>
                </div>
                
                {/* Orbiting elements */}
                <div className="absolute -top-4 -right-4 text-sm animate-bounce drop-shadow-lg transform rotate-45">🎯</div>
                <div className="absolute -bottom-4 -left-4 text-sm animate-bounce delay-500 drop-shadow-lg transform -rotate-45">🔧</div>
              </div>
            </div>
            
            {/* Hint text */}
            <p className="text-white/60 text-xs font-mono mt-4 animate-pulse">
              where innovation meets celebration
            </p>
          </div>
        </div>
      </div>

      <div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold text-white/80">
        <p>Navigate through innovation • Use mouse wheel, arrows, or touch</p>
        <p className="opacity-60 mt-1">The carnival awaits • Join the makers revolution</p>
      </div>
      
      {/* Floating carnival particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 text-xs animate-float drop-shadow-lg opacity-40">🎪</div>
        <div className="absolute top-40 right-20 text-xs animate-float delay-1000 drop-shadow-lg opacity-40">🎨</div>
        <div className="absolute bottom-40 left-1/4 text-xs animate-float delay-2000 drop-shadow-lg opacity-40">⚡</div>
        <div className="absolute bottom-60 right-1/3 text-xs animate-float delay-3000 drop-shadow-lg opacity-40">🔧</div>
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </main>
  )
}
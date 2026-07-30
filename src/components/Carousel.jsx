import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { promoData } from '../constants'

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isCoolingDown, setIsCoolingDown] = useState(false)

  // Autoplay timer every 5 seconds (5000ms)
  useEffect(() => {
    if (isHovered) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promoData.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isHovered])

  // Helper to trigger a 500ms cooldown window
  const triggerCooldown = () => {
    setIsCoolingDown(true)
    setTimeout(() => {
      setIsCoolingDown(false)
    }, 500)
  }

  const handlePrev = () => {
    if (isCoolingDown) return
    triggerCooldown()
    setCurrentIndex((prev) => (prev - 1 + promoData.length) % promoData.length)
  }

  const handleNext = () => {
    if (isCoolingDown) return
    triggerCooldown()
    setCurrentIndex((prev) => (prev + 1) % promoData.length)
  }

  const handleCardClick = (index) => {
    if (isCoolingDown || index === currentIndex) return
    triggerCooldown()
    setCurrentIndex(index)
  }

  // Calculate relative offset diff for 4 items cyclic positioning
  const getDiff = (index) => {
    let diff = index - currentIndex
    if (diff > 1) diff -= promoData.length
    if (diff < -2) diff += promoData.length
    if (diff === -3) diff = 1
    return diff
  }

  return (
    <div
      className="w-full flex flex-col items-center py-4 select-none overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Carousel Stage */}
      <div className="relative w-full h-[210px] sm:h-[260px] md:h-[290px] flex justify-center items-center overflow-hidden">
        {promoData.map((promo, index) => {
          const diff = getDiff(index)

          // Center card
          const isCenter = diff === 0
          const isLeft = diff === -1
          const isRight = diff === 1

          // Calculate horizontal offset percentage: Center = 0%, Left = -62%, Right = +62%
          let translateX = diff * 62
          let scaleClass = 'scale-[0.82] opacity-50 z-10 cursor-pointer hover:opacity-75'
          let pointerEvents = 'pointer-events-auto'

          if (isCenter) {
            scaleClass = 'scale-100 opacity-100 z-30 shadow-2xl border border-white/20'
          } else if (!isLeft && !isRight) {
            // Hidden back items
            scaleClass = 'scale-[0.65] opacity-0 z-0 pointer-events-none'
            pointerEvents = 'pointer-events-none'
          }

          return (
            <div
              key={promo.id}
              onClick={() => handleCardClick(index)}
              style={{
                transform: `translateX(${translateX}%)`,
              }}
              className={`absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out w-[85%] sm:w-[500px] md:w-[620px] h-[190px] sm:h-[240px] md:h-[270px] rounded-2xl overflow-hidden ${scaleClass} ${pointerEvents}`}
            >
              {/* Banner Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${promo.bgColor} flex`}>
                {/* Left Text Content */}
                <div className="flex-1 p-4 sm:p-6 md:p-7 flex flex-col justify-between z-10 text-white">
                  {/* Top Tag & Brand */}
                  <div className="flex items-center gap-2">
                    <span className="bg-white/20 text-white text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider backdrop-blur-xs">
                      {promo.badge}
                    </span>
                    <span className="text-white/80 text-xs font-semibold tracking-wide capitalize">
                      {promo.brand}
                    </span>
                  </div>

                  {/* Main Headline & Discount */}
                  <div className="space-y-1 sm:space-y-2 my-auto">
                    <p className="text-xs sm:text-sm font-bold tracking-wide uppercase text-white/90 leading-snug max-w-xs">
                      {promo.title}
                    </p>
                    <div className="inline-block bg-yellow-400 text-gray-950 font-black text-base sm:text-xl md:text-2xl px-3 py-1 rounded-lg shadow-md transform -rotate-1">
                      {promo.discount}
                    </div>
                  </div>

                  {/* Validity Text */}
                  <p className="text-[10px] sm:text-xs text-white/70 italic">
                    {promo.validity}
                  </p>
                </div>

                {/* Right Image Visual */}
                <div className="w-1/3 sm:w-2/5 relative h-full">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 via-purple-900/30 to-transparent" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation Controls under Carousel */}
      <div className="flex items-center justify-center gap-4 mt-5 z-40">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={isCoolingDown}
          aria-label="Promo Sebelumnya"
          className={`w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all focus:outline-none ${
            isCoolingDown
              ? 'opacity-50 cursor-not-allowed text-gray-400'
              : 'text-gray-700 hover:text-[#1baa56] hover:border-[#1baa56] hover:shadow-lg cursor-pointer active:scale-95'
          }`}
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Middle Clickable Text */}
        <a
          href="#lihat-semua-promo"
          onClick={(e) => {
            e.preventDefault()
            alert('Membuka halaman semua promo!')
          }}
          className="text-sm sm:text-base font-bold text-gray-800 hover:text-[#1baa56] transition-colors px-3 py-1 cursor-pointer"
        >
          Lihat semua promo
        </a>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={isCoolingDown}
          aria-label="Promo Selanjutnya"
          className={`w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all focus:outline-none ${
            isCoolingDown
              ? 'opacity-50 cursor-not-allowed text-gray-400'
              : 'text-gray-700 hover:text-[#1baa56] hover:border-[#1baa56] hover:shadow-lg cursor-pointer active:scale-95'
          }`}
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  )
}

export default Carousel
import { ArrowRight } from 'lucide-react'

const RegionCard = ({
  title,
  image,
  isViewAll = false,
  onClick,
  className = ''
}) => {
  if (isViewAll) {
    return (
      <div
        onClick={onClick || (() => alert('Lihat semua area kos terpopuler'))}
        className={`group bg-white border border-gray-200/80 shadow-2xs hover:shadow-md rounded-xl h-36 sm:h-40 md:h-44 w-full flex items-center justify-center p-4 cursor-pointer transition-all duration-200 active:scale-98 ${className}`}
      >
        <div className="flex items-center gap-2 text-gray-900 font-bold text-base sm:text-lg md:text-xl group-hover:text-[#1baa56] transition-colors">
          <span>Lihat semua</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={onClick}
      className={`group relative rounded-xl overflow-hidden h-36 sm:h-40 md:h-44 w-full cursor-pointer shadow-2xs hover:shadow-lg transition-all duration-300 ${className}`}
    >
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
      />

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center p-4">
        {/* Region Title */}
        <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold text-center tracking-tight drop-shadow-md">
          {title}
        </h3>
      </div>
    </div>
  )
}

export default RegionCard

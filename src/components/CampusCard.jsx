import { ArrowRight } from 'lucide-react'

const CampusCard = ({
  name,
  city,
  logo,
  logoAlt,
  isViewAll = false,
  onClick,
  className = ''
}) => {
  if (isViewAll) {
    return (
      <div
        onClick={onClick || (() => alert('Lihat semua kos sekitar kampus'))}
        className={`group bg-white border border-gray-200/80 shadow-2xs hover:shadow-md rounded-xl h-24 sm:h-28 w-full flex items-center justify-center p-4 cursor-pointer transition-all duration-200 active:scale-98 ${className}`}
      >
        <div className="flex items-center gap-2 text-gray-900 font-bold text-base sm:text-lg group-hover:text-[#1baa56] transition-colors">
          <span>Lihat semua</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={onClick}
      className={`group bg-white border border-gray-200/80 shadow-2xs hover:shadow-md rounded-xl h-24 sm:h-28 w-full flex items-center gap-4 px-5 py-4 cursor-pointer transition-all duration-200 active:scale-98 ${className}`}
    >
      {/* Campus Logo */}
      <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-gray-50 border border-gray-100 p-1.5 group-hover:scale-105 transition-transform">
        <img
          src={logo}
          alt={logoAlt || name}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Campus Info */}
      <div className="flex flex-col justify-center overflow-hidden">
        <h4 className="text-base sm:text-lg font-semibold text-gray-900 truncate group-hover:text-[#1baa56] transition-colors">
          {name}
        </h4>
        <p className="text-xs sm:text-sm text-black font-normal truncate">
          {city}
        </p>
      </div>
    </div>
  )
}

export default CampusCard

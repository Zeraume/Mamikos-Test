import { Star, Zap, Gift, ThumbsUp } from 'lucide-react'

const formatPrice = (val) => {
  if (typeof val === 'number') {
    return 'Rp' + val.toLocaleString('id-ID')
  }
  return val
}

const RoomCard = ({
  image = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
  imageAlt = 'Foto Kos',
  specialTag, // e.g. "RARE KOST" or null
  showBadgeLogo = true,
  showThumbsUpBadge = false,
  type = 'Campur', // 'Putra' | 'Putri' | 'Campur'
  rating = 3.5, // e.g. 3.5
  remainingRooms = 1, // e.g. 1 or 3 -> "Sisa X kamar"
  title = 'Kost Habibie Ploso Tipe A',
  location = 'Tambaksari',
  facilities = 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
  price = 1472500,
  originalPrice = 1550000,
  discountText = 'Diskon 78rb',
  promoTag, // e.g. "Promo", "Promo Soft Opening", "Promo Sekolah", "Kos Megah Harga Murah"
  pricePeriod = '/bulan',
  onClick,
  className = ''
}) => {
  return (
    <div
      onClick={onClick}
      className={`group bg-white rounded-lg p-2.5 transition-all duration-200 hover:shadow-md cursor-pointer border border-gray-100 w-full max-w-[300px] flex flex-col gap-2.5 ${className}`}
    >
      {/* Top Section: Image & Special Tag */}
      <div className="relative w-full rounded-md overflow-hidden bg-gray-100">
        {/* Main Image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
          />

          {/* Top-Left Logo Badge */}
          {showBadgeLogo && (
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs rounded-md p-1 shadow-xs flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                <path
                  d="M12 4C8 4 6 7 6 10C6 14 12 14 12 17C12 19 10 20 8 20"
                  stroke="#7e22ce"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M16 4C12 4 10 7 10 10C10 14 16 14 16 17C16 19 14 20 12 20"
                  stroke="#ec4899"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </div>
          )}

          {/* Bottom-Left Thumbs Up Badge */}
          {showThumbsUpBadge && (
            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs rounded-full p-1 shadow-xs flex items-center justify-center">
              <ThumbsUp className="w-3 h-3 text-[#1baa56] fill-[#1baa56]" />
            </div>
          )}
        </div>

        {/* Special Tag below image (e.g. RARE KOST) */}
        {specialTag && (
          <div className="w-full bg-[#ede9fe] py-1 px-3 flex items-center justify-center gap-1.5 text-[#6d28d9] font-bold text-xs tracking-wider uppercase border-t border-purple-200/50">
            <div className="w-4 h-4 rounded-full bg-[#6d28d9] text-white flex items-center justify-center text-[9px]">
              ★
            </div>
            <span>{specialTag}</span>
          </div>
        )}
      </div>

      {/* Row 1: Room Type Badge, Rating & Remaining Rooms */}
      <div className="flex items-center gap-2 text-xs flex-wrap">
        {/* Room Type Badge */}
        <span className="border border-gray-300 rounded-md px-2 py-0.5 font-semibold text-gray-700 bg-white">
          {type}
        </span>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 font-bold text-gray-800">
            <Star className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <span>{rating}</span>
          </div>
        )}

        {/* Remaining Rooms Stock */}
        {remainingRooms && (
          <span className="text-red-500 italic font-normal">
            Sisa {remainingRooms} kamar
          </span>
        )}
      </div>

      {/* Row 2: Title, Location & Benefit Small Text */}
      <div className="space-y-0.5">
        <h4 className="text-sm font-semibold text-gray-800 line-clamp-1 group-hover:text-[#1baa56] transition-colors leading-snug">
          {title}
        </h4>
        <p className="text-xs font-bold text-gray-700">
          {location}
        </p>
        <p className="text-[11px] text-gray-400 font-normal line-clamp-1 pt-0.5">
          {Array.isArray(facilities) ? facilities.join(' · ') : facilities}
        </p>
      </div>

      {/* Row 3: Discount / Promo Tag & Price Information */}
      <div className="space-y-0.5 pt-1">
        {/* Promo Tag (Green text with Gift icon) */}
        {promoTag ? (
          <div className="flex items-center gap-1 text-xs font-semibold text-[#1baa56]">
            <Gift className="w-3.5 h-3.5 text-[#1baa56]" />
            <span>{promoTag}</span>
          </div>
        ) : (
          /* Standard Discount Info Row */
          (discountText || originalPrice) && (
            <div className="flex items-center gap-1.5 text-xs">
              {discountText && (
                <span className="text-red-500 font-bold flex items-center gap-0.5">
                  <Zap className="w-3 h-3 text-red-500 fill-red-500" />
                  {discountText}
                </span>
              )}
              {originalPrice && (
                <span className="text-gray-400 line-through text-[11px]">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
          )
        )}

        {/* Final Price & Period */}
        <div className="flex items-baseline gap-1 text-gray-900">
          <span className="text-base font-bold tracking-tight">
            {formatPrice(price)}
          </span>
          {pricePeriod && (
            <span className="text-xs text-gray-600 font-normal">
              {pricePeriod}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default RoomCard
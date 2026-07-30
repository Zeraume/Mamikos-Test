import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Button from './Button'
import CountdownCard from './CountdownCard'
import PaginationButton from './PaginationButton'
import { cities as defaultCities } from '../constants'

const RoomCardNav = ({
  // Title & Dropdown Props
  title = 'Promo Ngebut',
  selectedOption = 'Semua Kota',
  options = defaultCities,
  onSelectOption,
  showDropdown = true,

  // Countdown Props (Optional)
  showCountdown = true,
  countdownDays = 25,
  countdownHours = 3,
  countdownMinutes = 3,
  countdownSeconds = 45,

  // View All Button Props (Optional)
  showViewAll = true,
  viewAllText = 'Lihat semua',
  onViewAllClick,

  // Pagination Button Props (Optional)
  showPagination = true,
  onPrev,
  onNext,
  isPrevDisabled = false,
  isNextDisabled = false,
  prevAriaLabel = 'Halaman Sebelumnya',
  nextAriaLabel = 'Halaman Selanjutnya',

  className = ''
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  return (
    <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 ${className}`}>
      {/* Left Side: Title & City Dropdown */}
      <div className="flex items-center gap-3 relative flex-wrap">
        {title && (
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
            {title}
          </h2>
        )}

        {/* Dropdown Menu */}
        {showDropdown && options && options.length > 0 && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1.5 text-2xl sm:text-3xl font-semibold text-[#1baa56] hover:text-[#17964c] transition-colors focus:outline-none cursor-pointer underline underline-offset-4 decoration-2"
            >
              <span>{selectedOption}</span>
              <ChevronDown
                className={`w-6 h-6 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 max-h-60 overflow-y-auto">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (onSelectOption) onSelectOption(opt)
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full text-left px-4 py-2 text-sm font-semibold transition-colors hover:bg-gray-50 hover:text-[#1baa56] ${
                      selectedOption === opt
                        ? 'text-[#1baa56] bg-emerald-50/50'
                        : 'text-gray-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Side: Countdown, View All Button & Pagination */}
      <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap justify-between lg:justify-end">
        {/* Optional Countdown */}
        {showCountdown && (
          <CountdownCard
            initialDays={countdownDays}
            initialHours={countdownHours}
            initialMinutes={countdownMinutes}
            initialSeconds={countdownSeconds}
          />
        )}

        {/* Optional View All Button */}
        {showViewAll && (
          <Button
            variant="outlineGray"
            size="md"
            onClick={onViewAllClick || (() => alert('Lihat semua'))}
            className="shrink-0"
          >
            {viewAllText}
          </Button>
        )}

        {/* Separator Divider */}
        {(showViewAll || showCountdown) && showPagination && (
          <div className="h-6 w-[1px] bg-gray-200 hidden sm:block shrink-0" />
        )}

        {/* Optional Pagination Arrow Buttons */}
        {showPagination && (
          <PaginationButton
            size="sm"
            onPrev={onPrev}
            onNext={onNext}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
          />
        )}
      </div>
    </div>
  )
}

export default RoomCardNav

import { ChevronLeft, ChevronRight } from 'lucide-react'

const PaginationButton = ({
  // Single button props
  direction = 'prev', // 'prev' | 'next'
  onClick,
  disabled = false,
  size = 'md', // 'sm' | 'md' | 'lg'
  ariaLabel,
  className = '',

  // Group button props (optional)
  onPrev,
  onNext,
  isPrevDisabled = false,
  isNextDisabled = false,
  prevAriaLabel = 'Sebelumnya',
  nextAriaLabel = 'Selanjutnya',
  groupClassName = '',
  ...rest
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  const iconSizes = {
    sm: 'w-4.5 h-4.5',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  const renderSingleButton = (dir, handleClick, isDisabled, label, customClass = '') => {
    const isPrev = dir === 'prev'
    const Icon = isPrev ? ChevronLeft : ChevronRight
    const defaultLabel = label || (isPrev ? 'Sebelumnya' : 'Selanjutnya')

    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isDisabled}
        aria-label={defaultLabel}
        className={`rounded-full bg-white border border-gray-200 shadow-2xs flex items-center justify-center transition-all focus:outline-none ${
          sizeClasses[size] || sizeClasses.md
        } ${
          isDisabled
            ? 'opacity-40 cursor-not-allowed text-gray-300'
            : 'text-gray-700 hover:text-[#1baa56] hover:border-[#1baa56] hover:shadow-md cursor-pointer active:scale-95'
        } ${customClass}`.trim()}
        {...rest}
      >
        <Icon className={`${iconSizes[size] || iconSizes.md} stroke-[2.2]`} />
      </button>
    )
  }

  // If group props (onPrev / onNext) are passed, render both buttons together
  if (onPrev || onNext) {
    return (
      <div className={`flex items-center gap-2 shrink-0 ${groupClassName}`.trim()}>
        {renderSingleButton('prev', onPrev, isPrevDisabled, prevAriaLabel, className)}
        {renderSingleButton('next', onNext, isNextDisabled, nextAriaLabel, className)}
      </div>
    )
  }

  // Otherwise render a single direction button
  return renderSingleButton(direction, onClick, disabled, ariaLabel, className)
}

export default PaginationButton

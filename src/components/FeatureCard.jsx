import Button from './Button'

const FeatureCard = ({
  title,
  subtitle,
  image,
  imageAlt = 'Illustration',
  buttonText,
  buttonVariant = 'outline',
  onButtonClick,
  buttonElement,
  className = '',
  imageClassName = '',
  children
}) => {
  return (
    <div
      className={`relative bg-white border border-gray-200/90 rounded-lg p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden ${className}`}
    >
      {/* Background Decorative Wavy Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M -100 120 C 200 10 400 180 700 80 C 850 30 950 140 1100 90"
          stroke="#1baa56"
          strokeWidth="1.5"
        />
        <path
          d="M -50 160 C 250 40 450 200 750 100 C 900 50 1000 160 1150 110"
          stroke="#1baa56"
          strokeWidth="1"
        />
      </svg>

      {/* Left Side: Card Title, Subtitle, and Optional Button */}
      <div className="flex-1 z-10 space-y-2">
        {title && (
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 tracking-tight">
            {title}
          </h3>
        )}

        {subtitle && (
          <p className="text-sm md:text-base text-gray-600 font-normal leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}

        {children}

        {/* Optional Button below card-subtitle */}
        {(buttonText || buttonElement) && (
          <div className="pt-2">
            {buttonElement ? (
              buttonElement
            ) : buttonVariant === 'link' ? (
              <button
                type="button"
                onClick={onButtonClick}
                className="text-xs md:text-sm font-semibold text-gray-800 underline hover:text-[#1baa56] transition-colors cursor-pointer"
              >
                {buttonText}
              </button>
            ) : (
              <Button
                variant={buttonVariant}
                size="md"
                onClick={onButtonClick}
              >
                {buttonText}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Right Side: Image */}
      {image && (
        <div className={`z-10 shrink-0 flex items-center justify-center md:justify-end ${imageClassName}`}>
          {typeof image === 'string' ? (
            <img
              src={image}
              alt={imageAlt}
              className="max-h-32 md:max-h-40 object-contain rounded-lg"
            />
          ) : (
            image
          )}
        </div>
      )}
    </div>
  )
}

export default FeatureCard
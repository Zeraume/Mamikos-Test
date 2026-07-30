import { useState, useEffect } from 'react'

const CountdownCard = ({ initialDays = 25, initialHours = 3, initialMinutes = 3, initialSeconds = 45 }) => {
  const [totalSeconds, setTotalSeconds] = useState(
    initialDays * 86400 + initialHours * 3600 + initialMinutes * 60 + initialSeconds
  )

  useEffect(() => {
    if (totalSeconds <= 0) return

    const timer = setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [totalSeconds])

  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-400 font-medium leading-tight text-right hidden sm:block max-w-[90px]">
        Akan Berakhir dalam waktu:
      </span>

      <div className="flex items-center gap-1.5 bg-gray-100/90 p-1.5 rounded-lg text-xs sm:text-sm font-bold text-gray-800">
        <span className="bg-white px-2.5 py-1 rounded-md shadow-2xs">
          {days} Hari
        </span>
        <span className="bg-white px-2 py-1 rounded-md shadow-2xs min-w-[30px] text-center">
          {String(hours).padStart(2, '0')}
        </span>
        <span className="text-gray-400 font-bold">:</span>
        <span className="bg-white px-2 py-1 rounded-md shadow-2xs min-w-[30px] text-center">
          {String(minutes).padStart(2, '0')}
        </span>
        <span className="text-gray-400 font-bold">:</span>
        <span className="bg-white px-2 py-1 rounded-md shadow-2xs min-w-[30px] text-center">
          {String(seconds).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}

export default CountdownCard

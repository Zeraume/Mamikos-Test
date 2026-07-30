import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { featuresList } from '../constants'

const Features = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="w-full bg-gray-100 py-8 border-t border-gray-200">
      <div className="section-padding py-4">
        {/* Main Header & Description - Centered */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-xl lg:text-2xl font-bold text-[#2e3a44] tracking-tight">
            Mamikos - Aplikasi Anak Kos No. 1 di Indonesia
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal text-justify">
            Mamikos memanfaatkan teknologi untuk berkembang dari aplikasi cari kos menjadi aplikasi
            yang memudahkan calon anak kos untuk booking properti kos dan juga melakukan pembayaran
            kos. Saat ini kami memiliki lebih dari 2 juta kamar kos yang tersebar di lebih dari 140 kota
            di seluruh Indonesia. Mamikos juga menyediakan layanan manajemen properti, bernama
            Singgahsini dan Apik, untuk menjawab kebutuhan calon penghuni yang menginginkan kos
            eksklusif atau kos murah. Mamikos berusaha untuk bisa terus menyajikan daftar rumah kos
            dengan data ketersediaan kamar yang akurat, fasilitas kos terperinci, dilengkapi dengan
            foto serta detail harga kos, dan kemudahan survei via fitur virtual tour agar calon
            penghuni mendapatkan kenyamanan dalam proses pencarian dan booking kos.
          </p>
        </div>

        {/* Dropdown Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 text-base sm:text-lg font-bold text-[#2e3a44] hover:text-gray-500 transition-colors focus:outline-none cursor-pointer py-2 px-4 rounded-lg"
            aria-expanded={isOpen}
          >
            <span>Fitur yang dapat dimanfaatkan di Mamikos</span>
            {isOpen ? (
              <ChevronUp className="w-5 h-5 text-gray-600 stroke-[2.5]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600 stroke-[2.5]" />
            )}
          </button>
        </div>

        {/* Accordion Content (Poin a sampai i) */}
        {isOpen && (
          <div className="mt-6 max-w-5xl mx-auto space-y-6 text-left transition-all duration-300">
            {featuresList.map((item) => (
              <div key={item.letter} className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">
                  {item.letter}. &nbsp;{item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed pl-5 sm:pl-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Features

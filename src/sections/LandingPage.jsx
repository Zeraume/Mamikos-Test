import { useState } from 'react'
import { Search } from 'lucide-react'
import NavBar from '../components/NavBar'
import Button from '../components/Button'
import Carousel from '../components/Carousel'
import FeatureCard from '../components/FeatureCard'

const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      alert(`Mencari kos untuk: "${searchQuery}"`)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Header Navigation Bar */}
      <NavBar />

      {/* Main Hero Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Header, Subheader, and Search Bar */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
            {/* Header Text */}
            <h1 className="section-title">
              Mau cari kos?
            </h1>

            {/* Subheader Text */}
            <p className="section-subtitle">
              Dapatkan infonya dan langsung sewa di Mamikos.
            </p>

            {/* Search Bar Container */}
            <form onSubmit={handleSearch} className="w-full max-w-lg">
              <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1.5 shadow-sm hover:shadow-md transition-all duration-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                {/* Search Icon */}
                <div className="pl-3 pr-2 text-gray-400 flex items-center">
                  <Search className="w-5 h-5 text-gray-500 stroke-[2.2]" />
                </div>

                {/* Input Text Field */}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Masukan nama lokasi/area/alamat"
                  className="w-full bg-transparent py-2 px-2 text-gray-800 placeholder-gray-400 focus:outline-none text-sm sm:text-base font-bold"
                />

                {/* Search Button */}
                <Button
                  type="submit"
                  variant="solid"
                  size="lg"
                  className="px-6 py-2 font-semibold text-sm sm:text-base shrink-0 cursor-pointer"
                >
                  Cari
                </Button>
              </div>
            </form>
          </div>

          {/* Carousel Section */}
          <div className="col-span-1 lg:col-span-12 mt-4 sm:mt-8">
            <Carousel />
          </div>
        </div>

        {/* Feature Cards Examples matching requested designs */}
        <section className="space-y-6 max-w-5xl mx-auto pt-6">
          {/* Card 1: Daftarkan Kos */}
          <FeatureCard
            title="Daftarkan Kos Anda di Mamikos"
            subtitle="Berbagai fitur dan layanan untuk meningkatkan bisnis kos Anda"
            buttonText="Pelajari Lebih Lanjut"
            buttonVariant="outline"
            onButtonClick={() => alert('Daftarkan Kos Anda')}
            image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
          />

          {/* Card 2: Survei Kos (Half width style) */}
            <FeatureCard
              title="Survei Kos Idaman Kamu Sekarang!"
              subtitle="Untungnya ada fitur Survei Kos di Mamikos. Cari, pilih, survei, hingga sewa kos idaman dijamin aman dan GRATIS."
              buttonText="Baca selengkapnya"
              buttonVariant="link"
              onButtonClick={() => alert('Survei Kos')}
              image={
                <div className="w-24 h-24 flex items-center justify-center opacity-40">
                  <div className="grid grid-cols-5 gap-1.5">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#1baa56]" />
                    ))}
                  </div>
                </div>
              }
            />

          {/* Card 3: Kos Dikelola Mamikos (Without Button) */}
          <FeatureCard
            title="Kos Dikelola Mamikos, Terjamin Nyaman"
            subtitle="Disurvey langsung oleh Mamikos. Lokasi terverifikasi, bangunan kos lolos seleksi."
            image="/favicon.svg"
          />
        </section>
      </main>
    </div>
  )
}

export default LandingPage
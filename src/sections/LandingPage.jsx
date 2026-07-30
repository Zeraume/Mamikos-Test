import { useState } from 'react'
import { Search } from 'lucide-react'
import NavBar from '../components/NavBar'
import Button from '../components/Button'
import Carousel from '../components/Carousel'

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
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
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

                {/* Search Button - Uses Reusable Button component (variant solid: #1baa56 filled without outline) */}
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

          {/* Carousel Section spanning full width below hero header and search bar */}
          <div className="col-span-1 lg:col-span-12 mt-4 sm:mt-8">
            <Carousel />
          </div>
        </div>
      </main>
    </div>
  )
}

export default LandingPage
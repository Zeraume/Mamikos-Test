import { useState, useEffect } from "react";
import {
  Smartphone,
  CalendarDays,
  Megaphone,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  House,
  BedDouble,
  Building2,
  TrendingUp,
  Search,
} from "lucide-react";
import Button from "./Button";

const NavBar = () => {
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNavSearch, setShowNavSearch] = useState(false);
  const [navSearchQuery, setNavSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const heroSearch = document.getElementById("hero-search-bar");
      if (heroSearch) {
        const rect = heroSearch.getBoundingClientRect();
        // Show navbar search bar when hero search bar scrolls past navbar bottom
        setShowNavSearch(rect.bottom < 60);
      } else {
        setShowNavSearch(window.scrollY > 180);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full bg-white font-sans text-gray-800 shadow-xs border-b border-gray-100 sticky top-0 z-50">
      {/* Top Utility Bar - Hidden on smaller screens (< lg), shown on lg+ */}
      <div className="hidden lg:block bg-[#f9f9fb] border-b border-gray-200/60 py-1.5 px-4 text-xs text-gray-600">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Top Bar Left Items */}
          <div className="flex items-center space-x-6">
            <a
              href="#download-app"
              className="flex items-center gap-1.5 hover:text-[#1baa56] transition-colors font-normal"
            >
              <Smartphone className="w-4 h-4 text-gray-500" />
              <span>Download App</span>
            </a>

            <a
              href="#sewa-kos"
              className="flex items-center gap-1.5 hover:text-[#1baa56] transition-colors font-normal"
            >
              <CalendarDays className="w-4 h-4 text-gray-500" />
              <span>Sewa Kos</span>
            </a>
          </div>

          {/* Top Bar Right Items */}
          <div className="flex items-center">
            <a
              href="#promosikan-iklan"
              className="flex items-center gap-1.5 hover:text-[#1baa56] transition-colors font-normal"
            >
              <Megaphone className="w-4 h-4 text-gray-500" />
              <span>Promosikan Iklan Anda</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Left: Mamikos Brand Logo / Searchbar */}
        <div className="flex items-center gap-2.5">
          <a href="/" className="flex items-center gap-2.5 group shrink-0">
            {/* Mamikos Mascot SVG Icon */}
            <div className="w-9 h-9 relative flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full transform group-hover:scale-105 transition-transform"
              >
                {/* Hair Base */}
                <circle cx="50" cy="52" r="36" fill="#3a2318" />
                <circle cx="28" cy="48" r="14" fill="#3a2318" />
                <circle cx="72" cy="48" r="14" fill="#3a2318" />
                <circle cx="34" cy="32" r="13" fill="#3a2318" />
                <circle cx="66" cy="32" r="13" fill="#3a2318" />
                <circle cx="50" cy="28" r="14" fill="#3a2318" />

                {/* Green Clips / Rolls */}
                <circle
                  cx="28"
                  cy="24"
                  r="7"
                  fill="#1baa56"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="40"
                  cy="18"
                  r="7"
                  fill="#1baa56"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="60"
                  cy="18"
                  r="7"
                  fill="#1baa56"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="72"
                  cy="24"
                  r="7"
                  fill="#1baa56"
                  stroke="#ffffff"
                  strokeWidth="2"
                />

                {/* Face */}
                <ellipse cx="50" cy="56" rx="22" ry="20" fill="#fde3cf" />

                {/* Eyes */}
                <circle cx="42" cy="54" r="2.5" fill="#2d1c13" />
                <circle cx="58" cy="54" r="2.5" fill="#2d1c13" />

                {/* Cheeks */}
                <ellipse
                  cx="38"
                  cy="58"
                  rx="3.5"
                  ry="2"
                  fill="#f7a8b8"
                  opacity="0.6"
                />
                <ellipse
                  cx="62"
                  cy="58"
                  rx="3.5"
                  ry="2"
                  fill="#f7a8b8"
                  opacity="0.6"
                />

                {/* Smile */}
                <path
                  d="M 44 62 Q 50 67 56 62"
                  fill="none"
                  stroke="#2d1c13"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Bangs */}
                <path
                  d="M 32 46 Q 42 50 50 45 Q 58 50 68 46 Q 50 38 32 46 Z"
                  fill="#3a2318"
                />
              </svg>
            </div>

            {/* Logo Text (Hidden when Searchbar is visible) */}
            {!showNavSearch && (
              <span className="text-2xl font-bold text-[#1baa56] tracking-tight font-sans">
                mamikos
              </span>
            )}
          </a>

          {/* Searchbar when scrolled past hero searchbar */}
          {showNavSearch && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (navSearchQuery.trim()) {
                  alert(`Mencari kos untuk: "${navSearchQuery}"`);
                }
              }}
              className="flex-1 w-full max-w-[280px] xs:max-w-[360px] sm:max-w-[480px] md:max-w-[640px] lg:max-w-[760px] xl:max-w-[820px] transition-all duration-300"
            >
              <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 sm:p-1.5 shadow-sm focus-within:border-[#1baa56] focus-within:ring-2 focus-within:ring-[#1baa56]/20">
                <div className="pl-3 pr-2 text-gray-400 flex items-center shrink-0">
                  <Search className="w-5 h-5 text-gray-500 stroke-[2.2]" />
                </div>
                <input
                  type="text"
                  value={navSearchQuery}
                  onChange={(e) => setNavSearchQuery(e.target.value)}
                  placeholder="Masukan nama lokasi/area/alamat"
                  className="w-full bg-transparent py-1.5 px-2 text-gray-800 placeholder-gray-400 focus:outline-none text-xs sm:text-sm font-semibold"
                />
                <Button
                  type="submit"
                  variant="solid"
                  size="md"
                  className="px-5 sm:px-6 py-2 text-xs sm:text-sm font-bold shrink-0 cursor-pointer rounded-lg"
                >
                  Cari
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Right Desktop Nav Links (Hidden on mobile/md, shown on lg+) */}
        <div className="hidden lg:flex items-center space-x-10 text-sm">
          {/* "Cari Apa?" Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsSearchDropdownOpen(!isSearchDropdownOpen)}
              className="flex items-center gap-1 font-semibold text-gray-700 hover:text-[#1baa56] transition-colors py-1 focus:outline-none cursor-pointer"
            >
              <span>Cari Apa?</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isSearchDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isSearchDropdownOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                <a
                  href="#kos"
                  onClick={() => setIsSearchDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#1baa56] transition-colors"
                >
                  <BedDouble className="w-5 h-5 text-gray-800" />
                  <span className="font-medium">Kos</span>
                </a>
                <a
                  href="#kos-singgahsini"
                  onClick={() => setIsSearchDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#1baa56] transition-colors"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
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
                  <span className="font-medium">Kos Singgahsini & Apik</span>
                </a>
                <a
                  href="#kos-andalan"
                  onClick={() => setIsSearchDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#1baa56] transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-[#f5a623] text-white flex items-center justify-center font-bold text-[10px] leading-none">
                    A
                  </div>
                  <span className="font-medium">Kos Andalan</span>
                </a>
                <a
                  href="#apartemen"
                  onClick={() => setIsSearchDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#1baa56] transition-colors"
                >
                  <Building2 className="w-5 h-5 text-gray-800" />
                  <span className="font-medium">Apartemen</span>
                </a>
                <a
                  href="#jual-beli-properti"
                  onClick={() => setIsSearchDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#1baa56] transition-colors"
                >
                  <House className="w-5 h-5 text-gray-800" />
                  <span className="font-medium">Jual-Beli Properti</span>
                </a>
              </div>
            )}
          </div>

          {/* Pusat Bantuan */}
          <a
            href="#pusat-bantuan"
            className="font-semibold text-gray-700 hover:text-[#1baa56] transition-colors"
          >
            Pusat Bantuan
          </a>

          {/* Syarat dan Ketentuan */}
          <a
            href="#syarat-ketentuan"
            className="font-semibold text-gray-700 hover:text-[#1baa56] transition-colors"
          >
            Syarat dan Ketentuan
          </a>

          {/* Reusable Template Buttons */}
          <Button
            variant="outline"
            size="md"
            onClick={() => alert("Masuk Sebagai Pencari")}
          >
            Masuk
          </Button>
        </div>

        {/* Mobile / Tablet Hamburger Button (Shown on < lg) */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Buka Menu"
            className="p-1.5 text-gray-700 hover:text-[#1baa56] focus:outline-none cursor-pointer rounded-md hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-6 h-6 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* Sidebar Overlay Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Slide-out Sidebar Drawer (Full screen on mobile, w-[360px] on md+) */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-full md:w-[360px] bg-white z-[70] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 flex items-center justify-end">
          <button
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Tutup Menu"
            className="p-1.5 text-gray-500 hover:text-gray-800 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Sidebar Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4">
          {/* Top Categories with left icons & right chevron arrows */}
          <div className="space-y-4">
            <a
              href="#kos"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center justify-between text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <div className="flex items-center gap-3.5">
                <BedDouble className="w-5 h-5 text-gray-800 group-hover:text-[#1baa56]" />
                <span>Kos</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#1baa56]" />
            </a>

            <a
              href="#kos-singgahsini"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center justify-between text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <div className="flex items-center gap-3.5">
                {/* Purple/Magenta interlocking logo representation */}
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path d="M12 4C8 4 6 7 6 10C6 14 12 14 12 17C12 19 10 20 8 20" stroke="#7e22ce" strokeWidth="2.8" strokeLinecap="round"/>
                    <path d="M16 4C12 4 10 7 10 10C10 14 16 14 16 17C16 19 14 20 12 20" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" opacity="0.85"/>
                  </svg>
                </div>
                <span>Kos Singgahsini & Apik</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#1baa56]" />
            </a>

            <a
              href="#kos-andalan"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center justify-between text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <div className="flex items-center gap-3.5">
                {/* Golden Circle badge 'A' icon */}
                <div className="w-5 h-5 rounded-full bg-[#f5a623] text-white flex items-center justify-center font-bold text-[10px] leading-none">
                  A
                </div>
                <span>Kos Andalan</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#1baa56]" />
            </a>

            <a
              href="#apartemen"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center justify-between text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <div className="flex items-center gap-3.5">
                <Building2 className="w-5 h-5 text-gray-800 group-hover:text-[#1baa56]" />
                <span>Apartemen</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#1baa56]" />
            </a>

            <a
              href="#jual-beli-properti"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center justify-between text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <div className="flex items-center gap-3.5">
                <House className="w-5 h-5 text-gray-800 group-hover:text-[#1baa56]" />
                <span>Jual-Beli Properti</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#1baa56]" />
            </a>
          </div>

          <hr className="border-gray-100 my-2" />

          {/* Promosikan Iklan Anda */}
          <div>
            <a
              href="#promosikan-iklan"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center gap-3.5 text-gray-800 hover:text-[#1baa56] font-semibold text-md transition-colors py-1 group"
            >
              <TrendingUp className="w-5 h-5 text-gray-800 group-hover:text-[#1baa56]" />
              <span>Promosikan Iklan Anda</span>
            </a>
          </div>

          <hr className="border-gray-100 my-2" />

          {/* Text-only Utility Links */}
          <div className="space-y-3">
            <a
              href="#download-app"
              onClick={() => setIsSidebarOpen(false)}
              className="block text-gray-800 hover:text-[#1baa56] font-normal text-sm transition-colors py-1"
            >
              Download Aplikasi
            </a>

            <a
              href="#pusat-bantuan"
              onClick={() => setIsSidebarOpen(false)}
              className="block text-gray-800 hover:text-[#1baa56] font-normal text-sm transition-colors py-1"
            >
              Pusat Bantuan
            </a>

            <a
              href="#blog-mamikos"
              onClick={() => setIsSidebarOpen(false)}
              className="block text-gray-800 hover:text-[#1baa56] font-normal text-sm transition-colors py-1"
            >
              Blog Mamikos
            </a>

            <a
              href="#syarat-ketentuan"
              onClick={() => setIsSidebarOpen(false)}
              className="block text-gray-800 hover:text-[#1baa56] font-normal text-sm transition-colors py-1"
            >
              Syarat dan Ketentuan
            </a>

            <a
              href="#kebijakan-privasi"
              onClick={() => setIsSidebarOpen(false)}
              className="block text-gray-800 hover:text-[#1baa56] font-normal text-sm transition-colors py-1"
            >
              Kebijakan Privasi
            </a>
          </div>
        </div>

        {/* Sidebar Footer Action Buttons */}
        <div className="p-5 border-t border-gray-100 bg-white flex flex-col gap-3">
          <Button
            variant="solid"
            size="md"
            fullWidth
            onClick={() => {
              setIsSidebarOpen(false);
              alert("Masuk Sebagai Pemilik");
            }}
          >
            Masuk Sebagai Pemilik
          </Button>
          <Button
            variant="outline"
            size="md"
            fullWidth
            onClick={() => {
              setIsSidebarOpen(false);
              alert("Masuk Sebagai Pencari");
            }}
          >
            Masuk Sebagai Pencari
          </Button>
        </div>
      </aside>
    </header>
  );
};

export default NavBar;

import { useState } from 'react'
import RoomCard from '../components/RoomCard'
import RoomCardNav from '../components/RoomCardNav'
import RegionCard from '../components/RegionCard'
import CampusCard from '../components/CampusCard'
import {
  dummyKosList,
  cities,
  rekomendasiKosList,
  rekomendasiCities,
  promoLagiKosList,
  promoLagiCities,
  popularRegions,
  popularCampuses
} from '../constants'

const ITEMS_PER_PAGE = 4

const Kos = () => {
  // Section 1: Promo Ngebut State
  const [promoNgebutCity, setPromoNgebutCity] = useState('Semua Kota')
  const [promoNgebutPage, setPromoNgebutPage] = useState(0)

  // Section 2: Rekomendasi Kos State
  const [rekomendasiCity, setRekomendasiCity] = useState('Denpasar Bali')
  const [rekomendasiPage, setRekomendasiPage] = useState(0)

  // Section 3: Kos Yang Lagi Promo State
  const [promoLagiCity, setPromoLagiCity] = useState('Semua Kota')
  const [promoLagiPage, setPromoLagiPage] = useState(0)

  // Filter 1: Promo Ngebut
  const filteredPromoNgebut =
    promoNgebutCity === 'Semua Kota'
      ? dummyKosList
      : dummyKosList.filter((item) => item.city === promoNgebutCity)

  // Filter 2: Rekomendasi Kos
  const filteredRekomendasi =
    rekomendasiCity === 'Semua Kota'
      ? rekomendasiKosList
      : rekomendasiKosList.filter(
          (item) =>
            item.city === rekomendasiCity ||
            item.location.toLowerCase().includes(rekomendasiCity.toLowerCase())
        )

  // Filter 3: Kos yang Lagi Promo
  const filteredPromoLagi =
    promoLagiCity === 'Semua Kota'
      ? promoLagiKosList
      : promoLagiKosList.filter((item) => item.city === promoLagiCity)

  return (
    <div className="section-padding">
      <div className="space-y-12">
        {/* SECTION 1: PROMO NGEBUT */}
        <div className="space-y-6">
          <RoomCardNav
            title="Promo Ngebut"
            selectedOption={promoNgebutCity}
            options={cities}
            onSelectOption={(city) => {
              setPromoNgebutCity(city)
              setPromoNgebutPage(0)
            }}
            showCountdown={true}
            showViewAll={true}
            onViewAllClick={() => alert('Lihat semua Promo Ngebut')}
            showPagination={true}
            onPrev={() => setPromoNgebutPage((prev) => Math.max(prev - 1, 0))}
            onNext={() =>
              setPromoNgebutPage((prev) =>
                Math.min(prev + 1, Math.ceil(filteredPromoNgebut.length / ITEMS_PER_PAGE) - 1)
              )
            }
            isPrevDisabled={promoNgebutPage === 0}
            isNextDisabled={
              promoNgebutPage >= Math.ceil(filteredPromoNgebut.length / ITEMS_PER_PAGE) - 1
            }
          />

          <div className="room-grid">
            {filteredPromoNgebut.length > 0 ? (
              filteredPromoNgebut
                .slice(promoNgebutPage * ITEMS_PER_PAGE, (promoNgebutPage + 1) * ITEMS_PER_PAGE)
                .map((kos) => <RoomCard key={kos.id} {...kos} />)
            ) : (
              <div className="col-span-full py-8 text-center text-gray-500 font-medium">
                Tidak ada kos ditemukan untuk {promoNgebutCity}.
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: REKOMENDASI KOS */}
        <div className="space-y-6">
          <RoomCardNav
            title="Rekomendasi kos di"
            selectedOption={rekomendasiCity}
            options={rekomendasiCities}
            onSelectOption={(city) => {
              setRekomendasiCity(city)
              setRekomendasiPage(0)
            }}
            showCountdown={false}
            showViewAll={true}
            onViewAllClick={() => alert('Lihat semua Rekomendasi Kos')}
            showPagination={true}
            onPrev={() => setRekomendasiPage((prev) => Math.max(prev - 1, 0))}
            onNext={() =>
              setRekomendasiPage((prev) =>
                Math.min(prev + 1, Math.ceil(filteredRekomendasi.length / ITEMS_PER_PAGE) - 1)
              )
            }
            isPrevDisabled={rekomendasiPage === 0}
            isNextDisabled={
              rekomendasiPage >= Math.ceil(filteredRekomendasi.length / ITEMS_PER_PAGE) - 1
            }
          />

          <div className="room-grid">
            {filteredRekomendasi.length > 0 ? (
              filteredRekomendasi
                .slice(rekomendasiPage * ITEMS_PER_PAGE, (rekomendasiPage + 1) * ITEMS_PER_PAGE)
                .map((kos) => <RoomCard key={kos.id} {...kos} />)
            ) : (
              <div className="col-span-full py-8 text-center text-gray-500 font-medium">
                Tidak ada kos ditemukan untuk {rekomendasiCity}.
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: KOS YANG LAGI PROMO */}
        <div className="space-y-6">
          <RoomCardNav
            title="Kos yang lagi promo di"
            selectedOption={promoLagiCity}
            options={promoLagiCities}
            onSelectOption={(city) => {
              setPromoLagiCity(city)
              setPromoLagiPage(0)
            }}
            showCountdown={false}
            showViewAll={true}
            onViewAllClick={() => alert('Lihat semua Kos yang lagi promo')}
            showPagination={true}
            onPrev={() => setPromoLagiPage((prev) => Math.max(prev - 1, 0))}
            onNext={() =>
              setPromoLagiPage((prev) =>
                Math.min(prev + 1, Math.ceil(filteredPromoLagi.length / ITEMS_PER_PAGE) - 1)
              )
            }
            isPrevDisabled={promoLagiPage === 0}
            isNextDisabled={
              promoLagiPage >= Math.ceil(filteredPromoLagi.length / ITEMS_PER_PAGE) - 1
            }
          />

          <div className="room-grid">
            {filteredPromoLagi.length > 0 ? (
              filteredPromoLagi
                .slice(promoLagiPage * ITEMS_PER_PAGE, (promoLagiPage + 1) * ITEMS_PER_PAGE)
                .map((kos) => <RoomCard key={kos.id} {...kos} />)
            ) : (
              <div className="col-span-full py-8 text-center text-gray-500 font-medium">
                Tidak ada kos ditemukan untuk {promoLagiCity}.
              </div>
            )}
          </div>
        </div>

        {/* SECTION 4: AREA KOS TERPOPULER */}
        <div className="space-y-6 pt-4">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-tight">
            Area Kos Terpopuler
          </h2>

          <div className="region-grid">
            {popularRegions.map((region) => (
              <RegionCard
                key={region.id}
                title={region.title}
                image={region.image}
                onClick={() => alert(`Membuka ${region.title}`)}
              />
            ))}

            {/* 8th Card: Special "Lihat semua →" Card */}
            <RegionCard
              isViewAll={true}
              onClick={() => alert('Membuka seluruh area kos terpopuler')}
            />
          </div>
        </div>

        {/* SECTION 5: KOS SEKITAR KAMPUS */}
        <div className="space-y-6 pt-4">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-tight">
            Kos Sekitar Kampus
          </h2>

          {/* 2 Rows x 4 Columns Grid (8 slots total: 7 campus cards + 1 view all card) */}
          <div className="region-grid">
            {popularCampuses.map((campus) => (
              <CampusCard
                key={campus.id}
                name={campus.name}
                city={campus.city}
                logo={campus.logo}
                onClick={() => alert(`Membuka kos sekitar ${campus.name} (${campus.city})`)}
              />
            ))}

            {/* 8th Card: Special "Lihat semua →" Card */}
            <CampusCard
              isViewAll={true}
              onClick={() => alert('Membuka seluruh kos sekitar kampus')}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Kos
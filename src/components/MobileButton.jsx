import { useState } from 'react'
import { Search, Heart, MessageSquare } from 'lucide-react'

const MobileButton = () => {
  const [activeTab, setActiveTab] = useState('cari')

  const navItems = [
    {
      id: 'cari',
      label: 'Cari',
      icon: Search
    },
    {
      id: 'favorit',
      label: 'Favorit',
      icon: Heart
    },
    {
      id: 'chat',
      label: 'Chat',
      icon: MessageSquare
    }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 py-1.5 px-4 block sm:hidden shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                if (item.id === 'favorit') alert('Membuka Favorit')
                if (item.id === 'chat') alert('Membuka Chat')
              }}
              className="flex flex-col items-center justify-center gap-0.5 py-1 px-4 focus:outline-none cursor-pointer transition-colors"
            >
              <Icon
                className={`w-6 h-6 stroke-[2.2] transition-colors ${
                  isActive
                    ? 'text-[#1baa56] fill-[#1baa56]/10'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              />
              <span
                className={`text-xs font-semibold tracking-tight transition-colors ${
                  isActive
                    ? 'text-[#1baa56]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MobileButton

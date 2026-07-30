import NavBar from './components/NavBar'
import LandingPage from './sections/LandingPage'
import Kos from './sections/Kos'
import Features from './sections/Features'
import Footer from './sections/Footer'
import MobileButton from './components/MobileButton'

const App = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans pb-14 sm:pb-0">
      <NavBar />
      <main className="flex-1 w-full space-y-16 py-8">
        <LandingPage />
        <Kos />
        <Features />
      </main>
      <Footer />
      <MobileButton />
    </div>
  )
}

export default App

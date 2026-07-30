import NavBar from './components/NavBar'
import LandingPage from './sections/LandingPage'
import Kos from './sections/Kos'

const App = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <NavBar />
      <main className="flex-1 w-full space-y-16 py-8">
        <LandingPage />
        <Kos />
      </main>
    </div>
  )
}

export default App

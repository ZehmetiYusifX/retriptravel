import Hero from './components/Hero'
import FeaturedTours from './components/FeaturedTours'
import Navbar from './components/Navbar'
import Whatsapp from './components/Whatsapp'

export default function Home() {
  return (
    <main className="bg-[#f8fafc] text-slate-900">
      <Navbar />
      <Hero />
      <FeaturedTours />
      <Whatsapp />
    </main>
  )
}
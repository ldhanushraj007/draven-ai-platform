import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import Cart from '../components/Cart'
import Profile from '../components/Profile'
import CustomCursor from '../components/CustomCursor'

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <CustomCursor />
      <Header />
      <Hero />
      <Features />
      <Pricing />
      <Cart />
      <Profile />
    </main>
  )
}
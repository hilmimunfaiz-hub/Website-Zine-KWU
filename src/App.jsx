import Navbar from './components/Navbar'
import Hero from './components/Hero'
import KindOfPeople from './components/KindOfPeople'
import Pita from './components/Pita'
import WhatIsPlesir from './components/WhatIsPlesir'
import Zine from './components/Zine'
import OurProduct from './components/OurProduct'
import ContactUs from './components/ContactUs'
import MakeItYours from './components/MakeItYours'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-[#111111]">
      <Navbar />
      <main>
        <Hero />
        <KindOfPeople />
        <Pita variant="top" className="mt-6 md:mt-12 lg:mt-14" />
        <WhatIsPlesir />
        <Zine />
        <Pita variant="bottom" />
        <OurProduct />
        <MakeItYours />
        <ContactUs />
      </main>
      <Footer />
    </div>
  )
}

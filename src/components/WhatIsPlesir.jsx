import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import whatIsWebSvg from '../assets/Isi Card Inside The Plesir View Web/What Is Plesir.svg'
import insideWebSvg from '../assets/Isi Card Inside The Plesir View Web/Inside The Plesir.svg'
import travelWebSvg from '../assets/Isi Card Inside The Plesir View Web/Travel Companion.svg'
import tombolNextWebSvg from '../assets/Isi Card Inside The Plesir View Web/Tomnbol Next Web.svg'
import whatIsHpSvg from '../assets/Isi Card Inside The Plesir View HP/What Is Plesir HP.svg'
import insideHpSvg from '../assets/Isi Card Inside The Plesir View HP/Inside the Plesir HP.svg'
import travelHpSvg from '../assets/Isi Card Inside The Plesir View HP/Travel Companions HP.svg'
import tombolNextHpSvg from '../assets/Isi Card Inside The Plesir View HP/Tombol Next HP.svg'
import bintangKuningSvg from '../assets/Asset/Bintang.svg'
import bintangPinkSvg from '../assets/Asset/Bintang 3.svg'

const CARDS = [
  {
    id: 'what-is',
    title: 'What Is plĕsir',
    webSvg: whatIsWebSvg,
    hpSvg: whatIsHpSvg,
  },
  {
    id: 'inside',
    title: 'Inside the plĕsir',
    webSvg: insideWebSvg,
    hpSvg: insideHpSvg,
  },
  {
    id: 'travel',
    title: 'Travel Companion',
    webSvg: travelWebSvg,
    hpSvg: travelHpSvg,
  },
]

export default function WhatIsPlesir() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const activeCard = CARDS[activeIndex]
  const nextCard = CARDS[(activeIndex + 1) % CARDS.length]
  const thirdCard = CARDS[(activeIndex + 2) % CARDS.length]

  const handleNext = () => {
    setHasInteracted(true)
    setActiveIndex((prev) => (prev + 1) % CARDS.length)
  }

  const shouldRotateIn = hasInteracted && !prefersReducedMotion

  return (
    <section
      id="about"
      aria-label="What Is plĕsir"
      className="relative w-full scroll-mt-20 overflow-hidden bg-cream pt-12 pb-10 md:pt-20 md:pb-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-10 lg:px-[76px]">
        {/* Mobile Stack (acuan m1.png, HP SVG 339x493) */}
        <div className="relative mx-auto w-full max-w-[342px] py-4 md:hidden">
          {/* Background tilted cards (stay stationary) */}
          <img
            src={thirdCard.hpSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 w-full origin-center rotate-[4.5deg] select-none"
          />
          <img
            src={nextCard.hpSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 w-full origin-center rotate-[2.2deg] select-none"
          />

          {/* Active front card */}
          <motion.div
            key={`hp-${activeCard.id}`}
            initial={shouldRotateIn ? { rotate: 5 } : false}
            animate={{ rotate: 0 }}
            transition={shouldRotateIn ? { duration: 0.25, ease: 'easeOut' } : { duration: 0 }}
            className="relative z-10 origin-center"
          >
            <img
              src={activeCard.hpSvg}
              alt={activeCard.title}
              className="block h-auto w-full select-none"
            />
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next card (${nextCard.title})`}
              className="absolute top-0 right-[5.2%] z-20 min-h-[44px] min-w-[44px] w-[22.8%] cursor-pointer transition-transform active:scale-95"
            >
              <img
                src={tombolNextHpSvg}
                alt=""
                aria-hidden="true"
                className="block h-auto w-full select-none"
              />
            </button>
          </motion.div>
        </div>

        {/* Desktop & Tablet Stack (acuan kartu1-3.png, Web SVG 1182x631) */}
        <div className="relative mx-auto hidden w-full max-w-[1110px] py-8 md:block lg:py-10">
          {/* Background tilted cards (stay stationary) */}
          <img
            src={thirdCard.webSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-8 w-full origin-center rotate-[4.5deg] select-none lg:top-10"
          />
          <img
            src={nextCard.webSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-8 w-full origin-center rotate-[2.2deg] select-none lg:top-10"
          />

          {/* Active front card */}
          <motion.div
            key={`web-${activeCard.id}`}
            initial={shouldRotateIn ? { rotate: 5 } : false}
            animate={{ rotate: 0 }}
            transition={shouldRotateIn ? { duration: 0.25, ease: 'easeOut' } : { duration: 0 }}
            className="relative z-10 origin-center"
          >
            <img
              src={activeCard.webSvg}
              alt={activeCard.title}
              className="block h-auto w-full select-none"
            />
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next card (${nextCard.title})`}
              className="absolute top-0 right-[7.4%] z-20 min-h-[44px] min-w-[44px] w-[10.55%] cursor-pointer transition-transform hover:brightness-95 active:scale-95"
            >
              <img
                src={tombolNextWebSvg}
                alt=""
                aria-hidden="true"
                className="block h-auto w-full select-none"
              />
            </button>
          </motion.div>

          {/* Decorative stars (stay stationary in front of card edges) */}
          <img
            src={bintangKuningSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-30px] left-[-54px] z-20 w-[35%] max-w-[410px] select-none lg:bottom-[-42px] lg:left-[-68px]"
          />
          <img
            src={bintangPinkSvg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[17%] right-[-58px] z-20 w-[16.5%] max-w-[195px] select-none lg:right-[-72px]"
          />
        </div>
      </div>
    </section>
  )
}

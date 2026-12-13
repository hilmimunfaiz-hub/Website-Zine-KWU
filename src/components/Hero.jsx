import logoSvg from '../assets/Logo plĕsir.svg'
import bingkaiHeroSvg from '../assets/Bingkai Hero.svg'
import bungaKiriSvg from '../assets/Asset/Bunga Hero Kiri.svg'
import bungaKananSvg from '../assets/Asset/Bunga Hero Kanan.svg'
import wayangImg from '../assets/Halaman Zine/Wayang Orang Zine.png'
import triwinduImg from '../assets/Halaman Zine/Pasar Triwindu Zine.png'
import pasarGedeImg from '../assets/Halaman Zine/Pasar Gede Zine.png'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full scroll-mt-20 bg-cream pt-4 pb-16 md:pt-4 md:pb-24 lg:pt-6 lg:pb-28"
    >
      {/* Left blue flowers (from Bunga Banya.svg) */}
      <img
        src={bungaKiriSvg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[20px] left-0 z-10 w-[92px] select-none md:top-[225px] md:w-[210px] lg:top-[252px] lg:w-[258px]"
      />

      {/* Right blue flowers (from Bunga Banya.svg) — bottom edge sits behind Kind Of People step */}
      <img
        src={bungaKananSvg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-[28px] z-10 w-[108px] select-none md:bottom-[-24px] md:w-[225px] lg:bottom-[-40px] lg:w-[278px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 md:px-10 lg:px-[76px]">
        {/* Top Area: Title/Logo + Zine Collage */}
        <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between md:gap-4 lg:gap-0">
          {/* Brand Title */}
          <div className="relative z-20 flex flex-col items-center pt-2 md:w-[300px] md:shrink-0 md:items-start md:pt-8 lg:w-[375px] lg:pt-14">
            <span className="hidden self-end pr-1 font-serif text-[32px] leading-none text-orange md:block lg:text-[40px]">
              Zine
            </span>
            <div
              role="img"
              aria-label="plĕsir"
              className="aspect-[116/48] w-[202px] bg-orange md:w-[300px] lg:w-[372px]"
              style={{
                WebkitMaskImage: `url("${logoSvg}")`,
                maskImage: `url("${logoSvg}")`,
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
              }}
            />
          </div>

          {/* Right Collage inside Bingkai Hero */}
          <div className="relative z-20 mt-2 w-full max-w-[388px] md:mt-0 md:max-w-[660px] lg:max-w-[908px]">
            <div className="relative aspect-[935/506] w-full">
              <img
                src={bingkaiHeroSvg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none h-full w-full object-contain select-none"
              />
              <div className="absolute inset-0 grid grid-cols-3 items-center gap-[1.5%] px-[7.2%] pt-[5.8%] pb-[8.2%]">
                <img
                  src={wayangImg}
                  alt="Zine Wayang Orang Gedung Sriwedari"
                  className="w-full -translate-y-[4%] border-[1.5px] border-black object-cover shadow-xs"
                />
                <img
                  src={triwinduImg}
                  alt="Zine Pasar Triwindu"
                  className="w-full translate-y-[4.5%] border-[1.5px] border-black object-cover shadow-xs"
                />
                <img
                  src={pasarGedeImg}
                  alt="Zine Pasar Gede Hardjonagoro"
                  className="w-full -translate-y-[3.5%] border-[1.5px] border-black object-cover shadow-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Area: Tagline + Description Boxes */}
        <div className="relative z-20 mt-6 flex flex-col items-start md:mt-5 md:flex-row md:items-stretch lg:mt-6">
          <div className="w-[172px] border-[1.5px] border-black bg-orange px-3 py-2.5 text-white md:flex md:w-[215px] md:items-center md:px-4 md:py-3.5 lg:w-[242px] lg:px-5 lg:py-4">
            <p className="text-[11px] font-medium leading-[1.32] md:text-[13.5px] lg:text-[15px]">
              Travel beyond the usual,
              <br />
              one page at a time.
            </p>
          </div>
          <div className="-mt-[1.5px] w-[262px] border-[1.5px] border-black bg-blue px-3 py-2.5 text-white md:mt-0 md:-ml-[1.5px] md:flex md:w-[420px] md:items-center md:px-5 md:py-3.5 lg:w-[495px] lg:px-6 lg:py-4">
            <p className="text-[11.5px] font-normal leading-[1.32] md:text-[15px] lg:text-[17px]">
              Discover places, stories, and little details worth exploring through Plesir&apos;s
              travel zines.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

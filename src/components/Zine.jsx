import bungaBiruRowSvg from '../assets/Asset/Bunga Banya Biru.svg'
import badgeZineSvg from '../assets/Badge Zine.svg'
import batikKaumanImg from '../assets/Halaman Zine/Batik Kauman Zine.png'
import kampungBalongImg from '../assets/Halaman Zine/Kampung Balong Zine.png'
import closingImg from '../assets/Halaman Zine/Closing.png'
import wayangOrangImg from '../assets/Halaman Zine/Wayang Orang Zine.png'
import klentengImg from '../assets/Halaman Zine/Klenteng Zine.png'
import wongsoLemuImg from '../assets/Halaman Zine/Wongso Lemu Zine.png'
import puraImg from '../assets/Halaman Zine/Pura Zine.png'
import pasarTriwinduImg from '../assets/Halaman Zine/Pasar Triwindu Zine.png'
import timloSastroImg from '../assets/Halaman Zine/Timlo Sastro Zine.png'

const ZINE_POSTERS = {
  batikKauman: { src: batikKaumanImg, alt: 'Kampung Batik Kauman Zine' },
  kampungBalong: { src: kampungBalongImg, alt: 'Kampung Sudiro Prajan (Balong) Zine' },
  closing: { src: closingImg, alt: 'Tutorial Melipat Zine Plesir' },
  wayangOrang: { src: wayangOrangImg, alt: 'Wayang Orang Gedung Sriwedari Zine' },
  klenteng: { src: klentengImg, alt: 'Kelenteng Tien Kok Sie Zine' },
  wongsoLemu: { src: wongsoLemuImg, alt: 'Nasi Liwet Wongso Lemu Zine' },
  pura: { src: puraImg, alt: 'Pura Mangkunegaran Zine' },
  pasarTriwindu: { src: pasarTriwinduImg, alt: 'Pasar Triwindu Zine' },
  timloSastro: { src: timloSastroImg, alt: 'Rumah Makan Timlo Sastro Zine' },
}

export default function Zine() {
  return (
    <section
      id="collection"
      aria-label="Zine collection"
      className="relative w-full scroll-mt-20 overflow-hidden bg-cream pb-14 md:pb-20 lg:pb-24"
    >
      {/* Top blue flower border */}
      <div className="w-full overflow-hidden">
        <img
          src={bungaBiruRowSvg}
          alt=""
          aria-hidden="true"
          className="h-[88px] w-full object-cover object-center select-none md:h-auto md:object-contain"
        />
      </div>

      {/* Poster grid + Zine starburst badge */}
      <div className="relative mx-auto mt-2 max-w-[1440px] px-4 md:mt-6 md:px-10 lg:mt-8 lg:px-[60px]">
        {/* Yellow Zine starburst badge */}
        <img
          src={badgeZineSvg}
          alt="Zine"
          className="pointer-events-none absolute -top-[14px] left-[4px] z-20 w-[166px] select-none md:-top-[96px] md:left-[-10px] md:w-[390px] lg:-top-[132px] lg:left-[-16px] lg:w-[545px]"
        />

        {/* Mobile 3-column layout (acuan m1.png) */}
        <div className="grid grid-cols-3 items-stretch gap-2 md:hidden">
          {/* Mobile Col 1 */}
          <div className="flex flex-col gap-2 pt-[92px]">
            <img
              src={ZINE_POSTERS.batikKauman.src}
              alt={ZINE_POSTERS.batikKauman.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.wongsoLemu.src}
              alt={ZINE_POSTERS.wongsoLemu.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.closing.src}
              alt={ZINE_POSTERS.closing.alt}
              className="aspect-[315/310] w-full object-cover object-top"
            />
          </div>

          {/* Mobile Col 2 */}
          <div className="flex flex-col gap-2 pt-[26px]">
            <img
              src={ZINE_POSTERS.kampungBalong.src}
              alt={ZINE_POSTERS.kampungBalong.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.pura.src}
              alt={ZINE_POSTERS.pura.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.wayangOrang.src}
              alt={ZINE_POSTERS.wayangOrang.alt}
              className="aspect-[315/445] w-full object-cover"
            />
          </div>

          {/* Mobile Col 3 */}
          <div className="flex flex-col gap-2 pt-[58px]">
            <img
              src={ZINE_POSTERS.klenteng.src}
              alt={ZINE_POSTERS.klenteng.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.pasarTriwindu.src}
              alt={ZINE_POSTERS.pasarTriwindu.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.timloSastro.src}
              alt={ZINE_POSTERS.timloSastro.alt}
              className="min-h-0 w-full flex-1 object-cover object-top"
            />
          </div>
        </div>

        {/* Desktop & Tablet 4-column layout (acuan d1.png & d2.png) */}
        <div className="hidden md:grid md:grid-cols-4 md:items-stretch md:gap-4 lg:gap-[19px]">
          {/* Desktop Col 1 */}
          <div className="flex flex-col gap-4 pt-[112px] lg:gap-[20px] lg:pt-[158px]">
            <img
              src={ZINE_POSTERS.batikKauman.src}
              alt={ZINE_POSTERS.batikKauman.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.wongsoLemu.src}
              alt={ZINE_POSTERS.wongsoLemu.alt}
              className="aspect-[315/308] w-full object-cover object-top"
            />
          </div>

          {/* Desktop Col 2 */}
          <div className="flex flex-col gap-4 lg:gap-[20px]">
            <img
              src={ZINE_POSTERS.kampungBalong.src}
              alt={ZINE_POSTERS.kampungBalong.alt}
              className="aspect-[315/467] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.pura.src}
              alt={ZINE_POSTERS.pura.alt}
              className="aspect-[315/445] w-full object-cover"
            />
          </div>

          {/* Desktop Col 3 */}
          <div className="flex flex-col gap-4 lg:gap-[18px]">
            <img
              src={ZINE_POSTERS.closing.src}
              alt={ZINE_POSTERS.closing.alt}
              className="aspect-[315/146] w-full object-cover object-bottom"
            />
            <img
              src={ZINE_POSTERS.klenteng.src}
              alt={ZINE_POSTERS.klenteng.alt}
              className="aspect-[315/436] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.pasarTriwindu.src}
              alt={ZINE_POSTERS.pasarTriwindu.alt}
              className="aspect-[315/315] w-full object-cover object-top"
            />
          </div>

          {/* Desktop Col 4 */}
          <div className="flex flex-col justify-between gap-4 lg:gap-[42px]">
            <img
              src={ZINE_POSTERS.wayangOrang.src}
              alt={ZINE_POSTERS.wayangOrang.alt}
              className="aspect-[315/445] w-full object-cover"
            />
            <img
              src={ZINE_POSTERS.timloSastro.src}
              alt={ZINE_POSTERS.timloSastro.alt}
              className="aspect-[315/445] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

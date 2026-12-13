import { useRef, useState } from 'react'
import bgKindOfPeopleSvg from '../assets/Asset/Background Kind Of People.svg'
import framePinkSvg from '../assets/Foto Anggota/Group 56.svg'
import stampLabelSvg from '../assets/Foto Anggota/Subtract.svg'
import fotoMuunnn from '../assets/Foto Anggota/_DSC0213 1.png'
import fotoWafi from '../assets/Foto Anggota/_DSC0213 1-1.png'
import fotoViko from '../assets/Foto Anggota/_DSC0213 1-2.png'
import fotoKimet from '../assets/Foto Anggota/_DSC0213 1-3.png'
import fotoReza from '../assets/Foto Anggota/_DSC0213 1-4.png'
import fotoHunafa from '../assets/Foto Anggota/_DSC0213 1-5.png'
import fotoLio from '../assets/Foto Anggota/_DSC0213 1-6.png'

const MEMBERS = [
  {
    id: 'muunnn',
    photo: fotoMuunnn,
    name: 'Muunnn',
    role: 'Web Designer',
    extraLabel: 'hobby',
    extraValue: '',
  },
  {
    id: 'wafi',
    photo: fotoWafi,
    name: 'Wafi',
    role: 'Merch Designer',
    extraLabel: 'Age',
    extraValue: '',
  },
  {
    id: 'viko',
    photo: fotoViko,
    name: 'Viko',
    role: 'Zine Design',
    extraLabel: 'Age',
    extraValue: '',
  },
  {
    id: 'kimet',
    photo: fotoKimet,
    name: 'Kimet',
    role: 'Zine Design',
    extraLabel: 'Age',
    extraValue: '',
  },
  {
    id: 'reza',
    photo: fotoReza,
    name: 'Reza',
    role: 'Zine Designer',
    extraLabel: 'Age',
    extraValue: '',
  },
  {
    id: 'hunafa',
    photo: fotoHunafa,
    name: 'Hunafa',
    role: 'Merch Designer',
    extraLabel: 'Age',
    extraValue: '',
  },
  {
    id: 'lio',
    photo: fotoLio,
    name: 'Lio',
    role: 'Marketing',
    extraLabel: 'Age',
    extraValue: '',
  },
]

export default function KindOfPeople() {
  const trackRef = useRef(null)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 })
  const [isDragging, setIsDragging] = useState(false)

  const handlePointerDown = (e) => {
    // Allow native touch swipe on touch devices; enable drag-to-scroll for mouse/pen
    if (e.pointerType === 'touch') return
    const el = trackRef.current
    if (!el) return
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    }
    setIsDragging(true)
    el.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return
    const el = trackRef.current
    if (!el) return
    const dx = e.clientX - dragState.current.startX
    el.scrollLeft = dragState.current.scrollLeft - dx
  }

  const handlePointerEnd = (e) => {
    if (!dragState.current.active) return
    dragState.current.active = false
    setIsDragging(false)
    trackRef.current?.releasePointerCapture?.(e.pointerId)
  }

  return (
    <section
      id="kind-of-people"
      className="relative z-20 -mt-7 w-full scroll-mt-20 overflow-hidden md:-mt-14 lg:-mt-16"
    >
      {/* Stepped orange background SVG from src/assets */}
      <img
        src={bgKindOfPeopleSvg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-fill select-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] pt-[118px] pb-[95px] md:pt-[170px] md:pb-[145px] lg:pt-[205px] lg:pb-[185px]">
        <h2 className="px-4 text-center font-serif text-[40px] leading-[1.08] tracking-[-0.01em] text-pink md:text-[62px] lg:text-[78px]">
          Kind Of People
        </h2>

        {/* Horizontal draggable / swipeable card track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label="Kind Of People team members"
          className={`no-scrollbar mt-7 flex gap-2 overflow-x-auto pl-3 pr-4 select-none md:mt-10 md:gap-2.5 md:pl-8 md:pr-10 lg:mt-12 lg:gap-1.5 lg:pl-[46px] lg:pr-12 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {MEMBERS.map((member) => (
            <article
              key={member.id}
              className="relative aspect-[323/392] w-[170px] shrink-0 md:w-[258px] lg:w-[323px]"
            >
              {/* Jagged pink frame SVG (Group 56.svg) */}
              <img
                src={framePinkSvg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full select-none"
              />

              {/* Inner 298x367 card bounds */}
              <div className="absolute inset-[3.17%_3.85%]">
                {/* Portrait photo slot */}
                <div className="absolute top-[4.96%] right-[5.8%] bottom-[13.21%] left-[5.09%] overflow-hidden bg-[#1e1e1e]">
                  <img
                    src={member.photo}
                    alt={member.name}
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover object-top"
                  />
                </div>

                {/* Perforated white stamp label SVG (Subtract.svg) */}
                <div className="absolute top-[62.26%] left-1/2 aspect-[223/122] w-[74.83%] -translate-x-1/2">
                  <img
                    src={stampLabelSvg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-center px-[13%] py-[10%]">
                    <p className="text-[8.5px] font-bold leading-[1.45] tracking-[-0.03em] text-orange md:text-[12.5px] lg:text-[15.5px]">
                      <span className="block truncate">Name : {member.name}</span>
                      <span className="block truncate">Does : {member.role}</span>
                      <span className="block truncate">
                        {member.extraLabel} : {member.extraValue}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

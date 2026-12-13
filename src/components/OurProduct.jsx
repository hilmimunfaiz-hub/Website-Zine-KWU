import siluetKotaSvg from '../assets/Asset/Siluet Kota.svg'

function ProductCard({ title, featured = false }) {
  return (
    <article
      className={
        featured
            ? 'relative z-10 h-[300px] w-[58vw] max-w-[390px] shrink-0 border-[3px] border-cream md:h-[430px] md:w-[300px] lg:h-[500px] lg:w-[390px]'
            : 'relative h-[220px] w-[36vw] max-w-[340px] shrink-0 border-[3px] border-cream md:h-[330px] md:w-[250px] lg:h-[420px] lg:w-[340px]'
      }
    >
      <h3
        className={
          featured
            ? 'flex h-[58px] items-center justify-center bg-orange px-3 text-center font-serif text-[20px] leading-tight text-cream md:h-[62px] md:text-[23px] lg:h-[66px] lg:text-[27px]'
            : 'flex h-[50px] items-center justify-center bg-orange px-3 text-center font-serif text-[18px] leading-tight text-cream md:h-[58px] md:text-[22px] lg:h-[66px] lg:text-[27px]'
        }
      >
        {title}
      </h3>
      <div className="flex h-[calc(100%-50px)] items-center justify-center bg-pink md:h-[calc(100%-58px)] lg:h-[calc(100%-66px)]">
        <span
          className={
            featured
              ? 'text-center font-serif text-[38px] leading-[0.9] text-cream md:text-[48px] lg:text-[58px]'
              : 'text-center font-serif text-[28px] leading-[0.9] text-cream md:text-[42px] lg:text-[52px]'
          }
        >
          Coming
          <br />
          Soon
        </span>
      </div>
    </article>
  )
}

export default function OurProduct() {
  return (
    <section
      id="product"
      aria-label="Our Product"
      className="relative w-full overflow-hidden bg-blue pb-[70px] pt-10 md:pb-[150px] md:pt-14 lg:pb-[178px] lg:pt-[58px]"
    >
      <h2 className="relative z-10 text-center font-serif text-[42px] leading-none text-cream md:text-[76px] lg:text-[96px]">
        Our Product
      </h2>

      <div className="relative z-10 mx-auto mt-10 flex w-[130vw] -translate-x-[15vw] items-end justify-center gap-2 md:mt-14 md:w-[1120px] md:-translate-x-0 md:gap-10 lg:mt-16 lg:gap-12">
        <ProductCard title="Coming Soon" />
        <ProductCard title="Mlampah: Solo – First Edition" featured />
        <ProductCard title="Coming Soon" />
      </div>

      <img
        src={siluetKotaSvg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 w-[760px] max-w-none -translate-x-1/2 select-none md:w-[1100px] lg:w-full"
      />
    </section>
  )
}

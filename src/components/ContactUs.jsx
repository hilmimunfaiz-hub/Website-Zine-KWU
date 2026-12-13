import { useState } from 'react'
import bungaBanyaSvg from '../assets/Asset/Bunga Banya.svg'

const WHATSAPP_MESSAGE =
  'Halo, aku mau redeem buku kenangan zine dari Plesir! Aku sudah memiliki voucher/kode redeem dan ingin menukarkannya. Boleh minta informasi mengenai proses penukarannya? Terima kasih! 😊'

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    setStatus('')

    if (!name || !email || !message) {
      setStatus('Message not sent. Please try again.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Message not sent. Please try again.')
      return
    }

    setSending(true)
    try {
      const sheetUrl = import.meta.env.VITE_SHEET_URL
      if (!sheetUrl) {
        setStatus('Message not sent. Please try again.')
        setSending(false)
        return
      }

      const res = await fetch(sheetUrl, {
        method: 'POST',
        body: new URLSearchParams({ name, email, message }),
      })
      const data = await res.json()
      if (data.ok === true) {
        setForm({ name: '', email: '', message: '' })
        setStatus('Message sent')
      } else {
        setStatus('Message not sent. Please try again.')
      }
    } catch {
      setStatus('Message not sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const whatsappUrl = `https://wa.me/${import.meta.env.VITE_WA_NUMBER || '62895410600502'}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE,
  )}`

  return (
    <section
      id="contact"
      aria-label="Contact Us"
      className="w-full scroll-mt-20 overflow-hidden bg-cream pt-10 md:pt-14 lg:pt-16"
    >
      <div className="w-full">
        <img
          src={bungaBanyaSvg}
          alt=""
          aria-hidden="true"
          className="block h-auto w-full select-none"
        />
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pb-12 pt-3 md:px-10 md:pb-16 lg:px-[60px] lg:pb-20">
        <div className="grid md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-16">
          <div>
            <div className="mb-5 inline-block border-2 border-[#111111] bg-yellow px-4 py-2 text-[14px] font-bold tracking-[0.08em] text-[#111111] md:text-[15px] lg:text-[16px]">
              A NOTE TO PLĒSIR
            </div>
            <h2 className="font-serif text-[52px] leading-none text-blue md:text-[66px] lg:text-[84px]">
              Contact Us
            </h2>

            <div className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-[#111111] md:mt-7 md:text-[21px] lg:mt-8 lg:text-[24px]">
              <p>
                Found a hidden gem in Solo? Have a question
                <br className="hidden md:block" /> about our zines or an idea
                for a collaboration?
                <br className="hidden md:block" /> We’d love to hear from you.
              </p>
              <p className="mt-5 font-bold md:mt-6">
                Claim Your Memory Book on WhatsApp!
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-12 items-center gap-5 border-2 border-[#111111] bg-orange px-6 py-3 text-[17px] font-medium text-cream md:min-h-14 lg:px-8 lg:text-[18px]"
              >
                Chat on WhatsApp
                <span aria-hidden="true" className="text-[20px]">↗</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 border-[3px] border-[#111111] bg-blue md:mt-0"
          >
            <h3 className="border-b-[3px] border-[#111111] bg-yellow px-5 py-3 font-serif text-[34px] leading-none text-orange md:text-[38px] lg:px-7 lg:text-[44px]">
              Send us a note
            </h3>

            <div className="px-5 py-5 md:px-6 md:py-6 lg:px-7 lg:py-7">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-[16px] font-medium text-cream md:text-[18px]">
                  Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your name"
                    required
                    className="mt-2 block min-h-[54px] w-full border-2 border-[#111111] bg-cream px-4 py-3 text-[16px] text-[#111111] outline-none placeholder:text-[#686868] focus:border-yellow md:text-[17px]"
                  />
                </label>
                <label className="block text-[16px] font-medium text-cream md:text-[18px]">
                  Email
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    required
                    className="mt-2 block min-h-[54px] w-full border-2 border-[#111111] bg-cream px-4 py-3 text-[16px] text-[#111111] outline-none placeholder:text-[#686868] focus:border-yellow md:text-[17px]"
                  />
                </label>
              </div>

              <label className="mt-5 block text-[16px] font-medium text-cream md:text-[18px]">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us what's on your mind..."
                  required
                  rows={7}
                  className="mt-2 block min-h-[160px] w-full resize-y border-2 border-[#111111] bg-cream px-4 py-3 text-[16px] text-[#111111] outline-none placeholder:text-[#686868] focus:border-yellow md:text-[17px]"
                />
              </label>

              <button
                type="submit"
                disabled={sending}
                className="mt-5 flex min-h-12 items-center gap-5 border-2 border-[#111111] bg-yellow px-6 py-3 text-[17px] font-medium text-[#111111] disabled:cursor-not-allowed disabled:opacity-70 md:min-h-14 lg:px-8 lg:text-[18px]"
              >
                {sending ? 'Sending…' : 'Send message'}
                {!sending ? <span aria-hidden="true" className="text-[20px]">↗</span> : null}
              </button>

              {status ? (
                <p
                  role="status"
                  className="mt-4 text-[15px] font-medium text-cream"
                >
                  {status}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition duration-300 ${
          scrolled
            ? 'border-b border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A2540] text-white shadow-lg">
              R
            </div>
            <div className="leading-tight">
              <p className="text-lg font-bold tracking-wide text-[#0A2540]">
                RETRIP
              </p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Premium Travel
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#"
              className="text-sm font-medium text-slate-600 transition hover:text-[#FF6A3D]"
            >
              Turlar
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-600 transition hover:text-[#FF6A3D]"
            >
              Viza
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-600 transition hover:text-[#FF6A3D]"
            >
              Haqqımızda
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-600 transition hover:text-[#FF6A3D]"
            >
              Rəylər
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-600 transition hover:text-[#FF6A3D]"
            >
              Əlaqə
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0A2540] transition hover:border-slate-300 hover:bg-slate-50">
              Viza Məsləhəti
            </button>

            <button className="rounded-2xl bg-[#FF6A3D] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105">
              İndi Yaz
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[#0A2540] shadow-sm md:hidden"
            aria-label="Menu aç"
          >
            <span className="text-xl">☰</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-[#020617]/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />

          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white p-6 shadow-2xl">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-[#0A2540]">RETRIP</p>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  Premium Travel
                </p>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700"
                aria-label="Menu bağla"
              >
                ✕
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              <a
                href="#"
                className="rounded-2xl px-4 py-4 text-base font-semibold text-[#0A2540] transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Turlar
              </a>

              <a
                href="#"
                className="rounded-2xl px-4 py-4 text-base font-semibold text-[#0A2540] transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Viza
              </a>

              <a
                href="#"
                className="rounded-2xl px-4 py-4 text-base font-semibold text-[#0A2540] transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Haqqımızda
              </a>

              <a
                href="#"
                className="rounded-2xl px-4 py-4 text-base font-semibold text-[#0A2540] transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Rəylər
              </a>

              <a
                href="#"
                className="rounded-2xl px-4 py-4 text-base font-semibold text-[#0A2540] transition hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Əlaqə
              </a>
            </nav>

            <div className="mt-8 grid gap-3">
              <button className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-[#0A2540] transition hover:bg-slate-50">
                Viza Məsləhəti
              </button>

              <button className="rounded-2xl bg-[#FF6A3D] px-5 py-4 text-sm font-semibold text-white shadow-lg transition hover:opacity-95">
                WhatsApp ilə Yaz
              </button>
            </div>

            <div className="mt-10 rounded-3xl bg-[#0A2540] p-5 text-white">
              <p className="text-sm text-white/70">Xüsusi təklif</p>
              <h3 className="mt-2 text-xl font-bold">
                Erkən rezervasiyada endirim əldə et
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Seçilmiş turlarda xüsusi qiymətlər və premium xidmət imkanları.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
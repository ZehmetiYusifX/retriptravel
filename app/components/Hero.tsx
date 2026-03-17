'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1220] pt-24 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11,18,32,0.88), rgba(11,18,32,0.45)), url('/hero-travel.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,106,61,0.16),transparent_28%),radial-gradient(circle_at_left_center,rgba(255,255,255,0.06),transparent_20%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-md"
          >
            Premium Travel Experience
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold leading-tight md:text-7xl"
          >
            Dünyanı <span className="text-[#FF6A3D]">premium</span> şəkildə kəşf et
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-300"
          >
            Retrip ilə səyahət sadəcə bilet almaq deyil. Fərdi planlanmış marşrutlar,
            premium xidmət və problemsiz viza dəstəyi ilə yeni təcrübə yaşa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button className="rounded-2xl bg-[#FF6A3D] px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:scale-105">
              Turlara Bax
            </button>

            <button className="rounded-2xl border border-white/15 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/15">
              Viza Məsləhəti
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.25 }}
            className="mt-12 grid gap-4 rounded-[28px] border border-white/10 bg-white/10 p-4 backdrop-blur-xl md:grid-cols-4"
          >
            <div>
              <p className="text-xs text-slate-300">İstiqamət</p>
              <p className="mt-2 font-semibold">Dubai</p>
            </div>

            <div>
              <p className="text-xs text-slate-300">Tarix</p>
              <p className="mt-2 font-semibold">12 May - 18 May</p>
            </div>

            <div>
              <p className="text-xs text-slate-300">Səyahət növü</p>
              <p className="mt-2 font-semibold">Premium Tur</p>
            </div>

            <div className="flex items-end">
              <button className="w-full rounded-2xl bg-white px-5 py-3 font-semibold text-[#0B1220] transition duration-300 hover:scale-[1.02]">
                İndi Sorğu Göndər
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.35 }}
            className="mt-10 flex flex-wrap items-center gap-8 text-sm text-slate-300"
          >
            <div>
              <span className="text-2xl font-bold text-white">15K+</span>
              <p className="mt-1">Məmnun müştəri</p>
            </div>

            <div>
              <span className="text-2xl font-bold text-white">120+</span>
              <p className="mt-1">Premium istiqamət</p>
            </div>

            <div>
              <span className="text-2xl font-bold text-white">24/7</span>
              <p className="mt-1">Dəstək xidməti</p>
            </div>
          </motion.div>
        </div>

        <div className="hidden lg:flex justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-md rounded-[32px] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl shadow-2xl"
          >
            <div
              className="h-[460px] rounded-[26px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/hero-side.jpg')",
              }}
            />

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Xüsusi tur</p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  Monaco Luxury Escape
                </h3>
              </div>

              <span className="rounded-full bg-[#FF6A3D] px-4 py-2 text-sm font-semibold text-white">
                Yeni
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Premium otel, şəhər turları, transfer və viza dəstəyi ilə eksklüziv paket.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
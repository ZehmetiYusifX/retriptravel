'use client'

export default function FeaturedTours() {
  const tours = [
    {
      title: 'Dubai Premium',
      desc: 'Lüks otellər, şəhər turları və fərdi xidmət.',
      price: '899 AZN-dən',
      image: '/dubai.jpg',
      badge: 'Best Seller',
    },
    {
      title: 'Maldiv Escape',
      desc: 'Bal ayı və premium istirahət üçün ideal seçim.',
      price: '2499 AZN-dən',
      image: '/maldives.jpg',
      badge: 'Premium',
    },
    {
      title: 'Avropa Klassikası',
      desc: 'Paris, Roma və Praqa ilə unudulmaz marşrut.',
      price: '1799 AZN-dən',
      image: '/europe.jpg',
      badge: 'Populyar',
    },
  ]

  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-bold text-[#0A2540]">
              Seçilmiş Turlar
            </h2>
            <p className="mt-3 text-slate-500">
              Sizin üçün seçilmiş premium istiqamətlər
            </p>
          </div>

          <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-[#0A2540] transition duration-300 hover:bg-slate-50">
            Hamısına Bax
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {tours.map((tour) => (
            <div
              key={tour.title}
              className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${tour.image})` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/20">
                    {tour.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white">
                    {tour.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 leading-7">
                  {tour.desc}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-lg font-semibold text-[#FF6A3D] transition duration-300 group-hover:drop-shadow-[0_0_10px_rgba(255,106,61,0.35)]">
                    {tour.price}
                  </span>

                  <button className="rounded-2xl bg-[#0A2540] px-5 py-3 font-semibold text-white transition duration-300 hover:bg-[#12395f]">
                    Ətraflı
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Home() {
  return (
    <main className="w-full">
      
      {/* Banner */}
      <section className="bg-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Velas artesanais que transformam ambientes 🕯️
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Produzidas com cera vegetal, aromas marcantes e muito carinho.
            Perfeitas para presentear ou relaxar.
          </p>
        </div>
      </section>

      {/* Entrega */}
      <section className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-xl font-semibold">
              🚚 Receba em até 24 horas*
            </h2>
            <p className="text-gray-600">
              Consulte disponibilidade para sua região
            </p>
          </div>

          <button className="border px-6 py-3 rounded hover:bg-black hover:text-white transition">
            Ver todas as velas
          </button>
        </div>
      </section>

      {/* Produtos */}
      <section>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold mb-8">
            Nossas velas
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="border rounded p-4">
              <div className="h-40 bg-neutral-200 mb-4 rounded" />
              <h3 className="font-semibold">Vela Lavanda</h3>
              <p className="text-sm text-gray-600 mb-2">
                Aroma relaxante
              </p>
              <span className="font-bold">R$ 49,90</span>
            </div>

            <div className="border rounded p-4">
              <div className="h-40 bg-neutral-200 mb-4 rounded" />
              <h3 className="font-semibold">Vela Baunilha</h3>
              <p className="text-sm text-gray-600 mb-2">
                Aroma aconchegante
              </p>
              <span className="font-bold">R$ 54,90</span>
            </div>

            <div className="border rounded p-4">
              <div className="h-40 bg-neutral-200 mb-4 rounded" />
              <h3 className="font-semibold">Vela Cítrica</h3>
              <p className="text-sm text-gray-600 mb-2">
                Aroma energizante
              </p>
              <span className="font-bold">R$ 44,90</span>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

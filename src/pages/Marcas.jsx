import { Star, ArrowRight, CheckCircle } from 'lucide-react';

const brands = [
  {
    id: 1,
    name: 'Apple',
    logo: '🍎',
    products: 156,
    rating: 4.9,
    description: 'Innovación y diseño premium en cada producto',
    image: 'https://images.unsplash.com/photo-1611472173362-3f53dbd65d80?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-gray-800 to-gray-600'
  },
  {
    id: 2,
    name: 'Sony',
    logo: '📷',
    products: 124,
    rating: 4.8,
    description: 'Excelencia en audio, cámaras y entretenimiento',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-blue-600 to-blue-800'
  },
  {
    id: 3,
    name: 'Samsung',
    logo: '📱',
    products: 198,
    rating: 4.7,
    description: 'Tecnología avanzada para todos los hogares',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-indigo-600 to-blue-600'
  },
  {
    id: 4,
    name: 'Canon',
    logo: '📸',
    products: 89,
    rating: 4.8,
    description: 'Líder mundial en fotografía profesional',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-red-600 to-red-800'
  },
  {
    id: 5,
    name: 'Dell',
    logo: '💻',
    products: 76,
    rating: 4.6,
    description: 'Computadoras y soluciones empresariales',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 6,
    name: 'DJI',
    logo: '🚁',
    products: 42,
    rating: 4.7,
    description: 'Drones profesionales y cinematográficos',
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-emerald-600 to-teal-600'
  },
  {
    id: 7,
    name: 'Bose',
    logo: '🎧',
    products: 58,
    rating: 4.9,
    description: 'Audio de alta fidelidad sin compromiso',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-slate-700 to-gray-800'
  },
  {
    id: 8,
    name: 'Logitech',
    logo: '⌨️',
    products: 134,
    rating: 4.6,
    description: 'Periféricos y accesorios de gaming',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&h=400&fit=crop',
    verified: true,
    color: 'from-blue-600 to-purple-600'
  },
];

export default function Marcas() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
              Marcas Premium
            </h1>
            <p className="text-stone-600 text-lg">
              Solo trabajamos con las marcas más reconocidas del mundo. Calidad garantizada en cada compra.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Marcas oficiales', value: '50+', icon: '✓' },
              { label: 'Productos', value: '1,200+', icon: '📦' },
              { label: 'Rating promedio', value: '4.8', icon: '⭐' },
              { label: 'Garantía', value: '100%', icon: '🛡️' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl mb-2">{stat.icon}</p>
                <p className="text-3xl font-bold text-stone-900 mb-1">{stat.value}</p>
                <p className="text-sm text-stone-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-3xl font-bold">Nuestras Marcas</h2>
            <div className="flex items-center gap-2 text-sm text-stone-600">
              <CheckCircle size={16} className="text-emerald-600" />
              <span>Todas las marcas verificadas</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.map(brand => (
              <div
                key={brand.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden bg-stone-100">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-60 group-hover:opacity-70 transition-opacity`} />

                  {/* Logo/Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl filter drop-shadow-lg">
                      {brand.logo}
                    </div>
                  </div>

                  {/* Verified Badge */}
                  {brand.verified && (
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <CheckCircle size={14} className="text-emerald-600" />
                      <span className="text-xs font-medium text-stone-900">Oficial</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{brand.name}</h3>
                  <p className="text-sm text-stone-600 mb-3">{brand.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-500" fill="currentColor" />
                      <span className="text-sm font-medium">{brand.rating}</span>
                    </div>
                    <span className="text-sm text-stone-500">{brand.products} productos</span>
                  </div>

                  <button className="w-full bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-900 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 group">
                    Ver productos
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">¿Por qué comprar marcas oficiales?</h2>
            <p className="text-stone-600">Beneficios exclusivos al comprar en ABREU</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏆',
                title: 'Productos Auténticos',
                description: 'Garantía de autenticidad en todos nuestros productos. Sin imitaciones.'
              },
              {
                icon: '🔒',
                title: 'Garantía Oficial',
                description: 'Cobertura completa de garantía del fabricante en cada producto.'
              },
              {
                icon: '🎁',
                title: 'Soporte Premium',
                description: 'Atención especializada y soporte técnico de cada marca.'
              },
            ].map((benefit, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-stone-50 hover:bg-stone-100 transition-colors">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-stone-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

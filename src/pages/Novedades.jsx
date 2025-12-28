import { Star, Heart, Sparkles } from 'lucide-react';

const newProducts = [
  { id: 7, name: 'iPhone 15 Pro Max', price: 1199, image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?q=80&w=400&h=400&fit=crop', category: 'Smartphones', rating: 4.9, reviews: 4523, badge: 'Nuevo', colors: ['#1a1a1a', '#e5e5e5', '#1e3a5f', '#b8860b'], releaseDate: '2025-01-15' },
  { id: 8, name: 'Samsung Galaxy S24 Ultra', price: 1299, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&h=400&fit=crop', category: 'Smartphones', rating: 4.8, reviews: 3891, badge: 'Nuevo', colors: ['#1a1a1a', '#e5e5e5', '#4a148c'], releaseDate: '2025-01-10' },
  { id: 9, name: 'Meta Quest 3', price: 499, image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=400&h=400&fit=crop', category: 'VR/AR', rating: 4.7, reviews: 2134, badge: 'Nuevo', colors: ['#e5e5e5'], releaseDate: '2025-01-08' },
  { id: 10, name: 'AirPods Pro 3', price: 249, image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?q=80&w=400&h=400&fit=crop', category: 'Audio', rating: 4.9, reviews: 5621, badge: 'Nuevo', colors: ['#e5e5e5'], releaseDate: '2025-01-05' },
  { id: 11, name: 'Sony A7 V', price: 3299, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=400&h=400&fit=crop', category: 'Cámaras', rating: 4.8, reviews: 892, badge: 'Nuevo', colors: ['#1a1a1a'], releaseDate: '2025-01-03' },
  { id: 12, name: 'Nintendo Switch 2', price: 399, image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?q=80&w=400&h=400&fit=crop', category: 'Gaming', rating: 4.9, reviews: 6234, badge: 'Nuevo', colors: ['#dc143c', '#1e90ff', '#e5e5e5'], releaseDate: '2025-01-01' },
];

export default function Novedades({ onAddToCart, wishlist, onToggleWishlist }) {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-stone-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              Recién llegados
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
              Novedades
            </h1>
            <p className="text-stone-600 text-lg">
              Los últimos lanzamientos en tecnología premium. Sé el primero en tener lo más nuevo del mercado.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Productos nuevos', value: '12+' },
              { label: 'Esta semana', value: '6' },
              { label: 'Categorías', value: '8' },
              { label: 'Pre-órdenes', value: '3' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold text-stone-900 mb-1">{stat.value}</p>
                <p className="text-sm text-stone-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-bold">Últimos Lanzamientos</h2>
            <select className="px-4 py-2 rounded-full border border-stone-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-stone-300">
              <option>Más recientes</option>
              <option>Mayor precio</option>
              <option>Menor precio</option>
              <option>Más populares</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="relative aspect-square bg-stone-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white animate-pulse flex items-center gap-1">
                    <Sparkles size={12} />
                    {product.badge}
                  </span>
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      wishlist.includes(product.id) ? 'bg-red-500 text-white scale-110' : 'bg-white/80 text-stone-600 hover:bg-white hover:scale-110'
                    }`}
                  >
                    <Heart size={18} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                  </button>

                  {/* Quick Actions */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full bg-stone-900 text-white py-3 rounded-xl font-medium hover:bg-stone-800 transition-colors"
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-stone-400">{product.category}</p>
                    <p className="text-xs text-emerald-600 font-medium">{product.releaseDate}</p>
                  </div>
                  <h4 className="font-semibold text-stone-900 mb-2">{product.name}</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-500" fill="currentColor" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-sm text-stone-400">({product.reviews.toLocaleString()} reseñas)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">${product.price}</span>
                    <div className="flex gap-1">
                      {product.colors.map((color, i) => (
                        <span key={i} className="w-4 h-4 rounded-full border border-stone-200" style={{ background: color }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

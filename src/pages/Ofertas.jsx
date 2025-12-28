import { Star, Heart, Clock, Zap, Tag } from 'lucide-react';
import { useState, useEffect } from 'react';

const dealProducts = [
  { id: 13, name: 'Samsung 65" QLED 4K', price: 899, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=400&h=400&fit=crop', category: 'TVs', rating: 4.7, reviews: 1523, discount: 31, colors: ['#1a1a1a'], endsIn: '2d 5h' },
  { id: 14, name: 'Bose QuietComfort Ultra', price: 329, originalPrice: 429, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&h=400&fit=crop', category: 'Audio', rating: 4.8, reviews: 2891, discount: 23, colors: ['#1a1a1a', '#e5e5e5'], endsIn: '1d 12h' },
  { id: 15, name: 'GoPro Hero 12 Black', price: 349, originalPrice: 499, image: 'https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?q=80&w=400&h=400&fit=crop', category: 'Cámaras', rating: 4.6, reviews: 1234, discount: 30, colors: ['#1a1a1a'], endsIn: '3d 8h' },
  { id: 16, name: 'Dell XPS 13', price: 1199, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400&h=400&fit=crop', category: 'Laptops', rating: 4.9, reviews: 3421, discount: 25, colors: ['#52525b', '#e5e5e5'], endsIn: '5d 2h' },
  { id: 17, name: 'Logitech MX Master 3S', price: 79, originalPrice: 99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=400&h=400&fit=crop', category: 'Accesorios', rating: 4.8, reviews: 5623, discount: 20, colors: ['#1a1a1a', '#52525b'], endsIn: '12h' },
  { id: 18, name: 'Sony WF-1000XM5', price: 249, originalPrice: 299, image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?q=80&w=400&h=400&fit=crop', category: 'Audio', rating: 4.9, reviews: 4123, discount: 17, colors: ['#1a1a1a', '#e5e5e5'], endsIn: '2d 15h' },
];

export default function Ofertas({ onAddToCart, wishlist, onToggleWishlist }) {
  const [timeLeft, setTimeLeft] = useState('23:45:12');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hours = String(23 - now.getHours()).padStart(2, '0');
      const minutes = String(59 - now.getMinutes()).padStart(2, '0');
      const seconds = String(59 - now.getSeconds()).padStart(2, '0');
      setTimeLeft(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium mb-6 animate-pulse">
              <Zap size={16} />
              Ofertas por tiempo limitado
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
              Ofertas Especiales
            </h1>
            <p className="text-stone-600 text-lg mb-8">
              Aprovecha descuentos de hasta 50% en productos seleccionados. No dejes pasar estas oportunidades.
            </p>

            {/* Countdown Timer */}
            <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-4 shadow-lg">
              <div className="flex items-center gap-2 text-stone-600">
                <Clock size={20} />
                <span className="font-medium">Termina en:</span>
              </div>
              <div className="text-3xl font-bold text-red-600 font-mono">
                {timeLeft}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discount Categories */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Hasta 50% OFF', count: 12, color: 'bg-red-100 text-red-700' },
              { label: 'Hasta 30% OFF', count: 24, color: 'bg-orange-100 text-orange-700' },
              { label: 'Hasta 20% OFF', count: 45, color: 'bg-amber-100 text-amber-700' },
              { label: 'Envío Gratis', count: 89, color: 'bg-emerald-100 text-emerald-700' },
            ].map((cat, i) => (
              <button key={i} className={`${cat.color} rounded-xl p-4 text-center hover:scale-105 transition-transform`}>
                <p className="font-bold text-lg">{cat.label}</p>
                <p className="text-sm opacity-80">{cat.count} productos</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-bold">Mejores Ofertas</h2>
            <select className="px-4 py-2 rounded-full border border-stone-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-stone-300">
              <option>Mayor descuento</option>
              <option>Menor precio</option>
              <option>Más populares</option>
              <option>Termina pronto</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {dealProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="relative aspect-square bg-stone-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white flex items-center gap-1">
                      <Tag size={12} />
                      -{product.discount}%
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white flex items-center gap-1">
                      <Clock size={12} />
                      {product.endsIn}
                    </span>
                  </div>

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
                  <p className="text-sm text-stone-400 mb-1">{product.category}</p>
                  <h4 className="font-semibold text-stone-900 mb-2">{product.name}</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-500" fill="currentColor" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-sm text-stone-400">({product.reviews.toLocaleString()} reseñas)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-red-600">${product.price}</span>
                      <span className="text-sm text-stone-400 line-through">${product.originalPrice}</span>
                    </div>
                    <div className="flex gap-1">
                      {product.colors.map((color, i) => (
                        <span key={i} className="w-4 h-4 rounded-full border border-stone-200" style={{ background: color }} />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-stone-100">
                    <p className="text-sm text-emerald-600 font-medium">
                      Ahorrás ${product.originalPrice - product.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-br from-amber-100 to-orange-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Zap className="mx-auto mb-4 text-orange-600" size={48} />
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4 text-stone-900">
            No te pierdas ninguna oferta
          </h2>
          <p className="text-stone-600 text-lg mb-8">
            Suscríbete a nuestro newsletter y recibe alertas de las mejores ofertas
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
            <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform shadow-lg">
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

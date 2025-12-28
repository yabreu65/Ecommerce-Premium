import { useState } from 'react';
import { ArrowRight, Star, Heart, Truck, Shield, RotateCcw } from 'lucide-react';

const products = [
  { id: 1, name: 'Auriculares Sony WH-1000XM5', price: 399, originalPrice: 449, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&h=400&fit=crop', category: 'Audio', rating: 4.9, reviews: 2341, badge: 'Bestseller', colors: ['#1a1a1a', '#e5e5e5', '#1e3a5f'] },
  { id: 2, name: 'Apple Watch Ultra 2', price: 799, originalPrice: null, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=400&h=400&fit=crop', category: 'Wearables', rating: 4.8, reviews: 1876, badge: 'Nuevo', colors: ['#f5f5f0', '#1a1a1a'] },
  { id: 3, name: 'MacBook Pro 14" M3', price: 1999, originalPrice: 2199, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400&h=400&fit=crop', category: 'Laptops', rating: 4.9, reviews: 3421, badge: '-9%', colors: ['#52525b', '#a1a1aa'] },
  { id: 4, name: 'Canon EOS R5', price: 3899, originalPrice: null, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=400&h=400&fit=crop', category: 'Cámaras', rating: 4.7, reviews: 892, badge: null, colors: ['#1a1a1a'] },
  { id: 5, name: 'iPad Pro 12.9"', price: 1099, originalPrice: 1199, image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=400&h=400&fit=crop', category: 'Tablets', rating: 4.8, reviews: 2156, badge: 'Popular', colors: ['#52525b', '#e5e5e5'] },
  { id: 6, name: 'DJI Mini 3 Pro', price: 759, originalPrice: null, image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=400&h=400&fit=crop', category: 'Drones', rating: 4.6, reviews: 743, badge: null, colors: ['#737373'] },
];

const categories = ['Todos', 'Audio', 'Wearables', 'Laptops', 'Cámaras', 'Tablets', 'Drones'];

export default function Home({ searchQuery, onAddToCart, wishlist, onToggleWishlist }) {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProducts = products.filter(p =>
    (activeCategory === 'Todos' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-stone-100 via-stone-50 to-amber-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-6">
                Colección 2025
              </span>
              <h2 className="font-display text-5xl lg:text-7xl font-bold text-stone-900 leading-tight mb-6">
                Tecnología<br />
                <span className="text-stone-400">Premium</span>
              </h2>
              <p className="text-stone-600 text-lg mb-8 max-w-md">
                Descubrí nuestra selección exclusiva de productos tecnológicos de alta gama. Calidad sin compromisos.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-gradient-to-r from-stone-900 to-stone-700 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:scale-105 transition-transform shadow-lg hover:shadow-xl">
                  Explorar colección
                  <ArrowRight size={18} />
                </button>
                <button className="px-8 py-4 rounded-full font-medium border-2 border-stone-300 hover:border-stone-900 transition-colors">
                  Ver ofertas
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-stone-200 to-stone-300 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&h=600&fit=crop"
                  alt="Featured product"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                <p className="text-sm text-stone-500">Desde</p>
                <p className="text-2xl font-bold">$399</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Envío Gratis', desc: 'En pedidos +$500' },
              { icon: Shield, title: 'Garantía', desc: '2 años incluidos' },
              { icon: RotateCcw, title: 'Devoluciones', desc: '30 días gratis' },
              { icon: Star, title: 'Premium', desc: 'Productos originales' },
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
                  <feat.icon size={20} className="text-stone-600" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900">{feat.title}</p>
                  <p className="text-sm text-stone-500">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Categories */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
            <h3 className="font-display text-3xl font-bold">Productos Destacados</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border border-stone-300 transition-all ${
                    activeCategory === cat
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'text-stone-600 hover:bg-stone-900 hover:text-white hover:border-stone-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="relative aspect-square bg-stone-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.badge && (
                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold animate-pulse ${
                      product.badge === 'Nuevo' ? 'bg-emerald-500 text-white' :
                      product.badge === 'Bestseller' ? 'bg-amber-500 text-white' :
                      product.badge === 'Popular' ? 'bg-blue-500 text-white' :
                      'bg-red-500 text-white'
                    }`}>
                      {product.badge}
                    </span>
                  )}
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
                      <span className="text-xl font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-stone-400 line-through">${product.originalPrice}</span>
                      )}
                    </div>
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

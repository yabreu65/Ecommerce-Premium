import { Headphones, Watch, Laptop, Camera, Tablet, Plane, Smartphone, Gamepad2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Audio',
    icon: Headphones,
    count: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&h=400&fit=crop',
    description: 'Auriculares, altavoces y equipos de sonido premium',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 2,
    name: 'Wearables',
    icon: Watch,
    count: 28,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=600&h=400&fit=crop',
    description: 'Smartwatches y dispositivos inteligentes',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 3,
    name: 'Laptops',
    icon: Laptop,
    count: 32,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600&h=400&fit=crop',
    description: 'Portátiles de alta gama para profesionales',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 4,
    name: 'Cámaras',
    icon: Camera,
    count: 24,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=600&h=400&fit=crop',
    description: 'Cámaras profesionales y accesorios',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 5,
    name: 'Tablets',
    icon: Tablet,
    count: 18,
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=600&h=400&fit=crop',
    description: 'Tablets de última generación',
    color: 'from-violet-500 to-purple-500'
  },
  {
    id: 6,
    name: 'Drones',
    icon: Plane,
    count: 15,
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=600&h=400&fit=crop',
    description: 'Drones profesionales y de consumo',
    color: 'from-sky-500 to-blue-500'
  },
  {
    id: 7,
    name: 'Smartphones',
    icon: Smartphone,
    count: 52,
    image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?q=80&w=600&h=400&fit=crop',
    description: 'Los mejores smartphones del mercado',
    color: 'from-rose-500 to-pink-500'
  },
  {
    id: 8,
    name: 'Gaming',
    icon: Gamepad2,
    count: 38,
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=600&h=400&fit=crop',
    description: 'Consolas, accesorios y periféricos gaming',
    color: 'from-indigo-500 to-blue-500'
  },
];

export default function Categorias() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-100 via-stone-50 to-stone-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
              Categorías
            </h1>
            <p className="text-stone-600 text-lg">
              Explora nuestra selección completa organizada por categorías. Encuentra exactamente lo que buscas.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map(category => (
              <Link
                key={category.id}
                to="/"
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="aspect-video relative overflow-hidden bg-stone-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <category.icon className="text-white" size={24} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-stone-900">{category.name}</h3>
                    <span className="text-sm text-stone-500">{category.count} productos</span>
                  </div>
                  <p className="text-sm text-stone-600 mb-4">{category.description}</p>
                  <div className="flex items-center gap-2 text-stone-900 font-medium text-sm group-hover:gap-3 transition-all">
                    Ver productos
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-stone-300 text-lg mb-8">
            Contáctanos y te ayudaremos a encontrar el producto perfecto para ti
          </p>
          <button className="bg-white text-stone-900 px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform shadow-lg">
            Contactar soporte
          </button>
        </div>
      </section>
    </div>
  );
}

import { ShoppingBag, Heart, Search, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header({
  cartCount,
  wishlistCount,
  onCartOpen,
  onMenuOpen,
  searchQuery,
  onSearchChange
}) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/">
              <h1 className="font-display text-2xl font-bold tracking-tight cursor-pointer hover:text-stone-600 transition-colors">
                ABREU<span className="text-stone-400">.</span>
              </h1>
            </Link>
            <nav className="hidden lg:flex items-center gap-6">
              {[
                { name: 'Novedades', path: '/novedades' },
                { name: 'Categorías', path: '/categorias' },
                { name: 'Ofertas', path: '/ofertas' },
                { name: 'Marcas', path: '/marcas' }
              ].map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-stone-600 hover:text-stone-900 transition-colors text-sm font-medium"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  navigate('/');
                }}
                className="w-full bg-stone-100 rounded-full pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="hidden sm:flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="text-xs font-medium">{wishlistCount}</span>
              )}
            </button>
            <button
              onClick={onCartOpen}
              className="relative flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-colors"
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">Carrito</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={onMenuOpen} className="lg:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MobileMenu({ isOpen, onClose }) {
  const menuItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Novedades', path: '/novedades' },
    { name: 'Categorías', path: '/categorias' },
    { name: 'Ofertas', path: '/ofertas' },
    { name: 'Marcas', path: '/marcas' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-80 bg-white p-6 animate-slideIn">
        <button onClick={onClose} className="absolute top-6 right-6">
          <X size={24} />
        </button>
        <nav className="mt-12 space-y-4">
          {menuItems.map(item => (
            <Link
              key={item.name}
              to={item.path}
              onClick={onClose}
              className="block py-3 text-lg font-medium border-b border-stone-100 hover:text-stone-600 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

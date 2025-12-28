import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              ABREU<span className="text-stone-500">.</span>
            </h2>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Tu destino premium para tecnología de alta gama. Calidad, elegancia y exclusividad en cada producto.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-500 flex items-center justify-center transition-all hover:scale-110"
                  aria-label={`Social link ${i + 1}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Navegación</h3>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', path: '/' },
                { name: 'Novedades', path: '/novedades' },
                { name: 'Categorías', path: '/categorias' },
                { name: 'Ofertas', path: '/ofertas' },
                { name: 'Marcas', path: '/marcas' },
              ].map(link => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-stone-400 hover:text-amber-500 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-amber-500 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Atención al Cliente</h3>
            <ul className="space-y-3">
              {[
                'Mi cuenta',
                'Seguimiento de pedido',
                'Devoluciones',
                'Garantías',
                'Preguntas frecuentes',
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-amber-500 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="text-amber-500 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-sm text-stone-500">Email</p>
                  <a href="mailto:yoryiabreu@gmail.com" className="text-stone-300 hover:text-amber-500 transition-colors">
                    yoryiabreu@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-amber-500 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-sm text-stone-500">Teléfono</p>
                  <a href="tel:+541124982489" className="text-stone-300 hover:text-amber-500 transition-colors">
                    +54 11 2498-2489
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-sm text-stone-500">Dirección</p>
                  <p className="text-stone-300">
                    123 Premium Avenue<br />
                    New York, NY 10001
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Suscríbete a nuestro Newsletter
            </h3>
            <p className="text-stone-400 mb-6">
              Recibe ofertas exclusivas, novedades y tendencias tecnológicas directo en tu inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-6 py-3 rounded-full bg-stone-800 border border-stone-700 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-medium hover:scale-105 transition-transform shadow-lg hover:shadow-xl">
                Suscribirme
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-stone-500">
              © {currentYear} ABREU. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-1 text-sm text-stone-500">
              <span>Hecho con</span>
              <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
              <span>por el equipo ABREU</span>
            </div>
            <div className="flex gap-6 text-sm">
              {['Privacidad', 'Términos', 'Cookies'].map(item => (
                <a
                  key={item}
                  href="#"
                  className="text-stone-500 hover:text-amber-500 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-stone-800 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-stone-600">Métodos de pago aceptados:</p>
            <div className="flex gap-4 items-center">
              {['💳 Visa', '💳 Mastercard', '💳 Amex', '💰 PayPal', '🍎 Apple Pay', '📱 Google Pay'].map(method => (
                <span key={method} className="text-sm text-stone-600 hover:text-stone-400 transition-colors">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

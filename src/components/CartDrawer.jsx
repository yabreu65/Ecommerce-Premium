import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveFromCart }) {
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-400 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="font-display text-xl font-bold">Tu Carrito ({cartCount})</h3>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={48} className="mx-auto text-stone-300 mb-4" />
              <p className="text-stone-500">Tu carrito está vacío</p>
              <button onClick={onClose} className="mt-4 text-stone-900 font-medium underline">
                Seguir comprando
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 animate-fadeIn">
                  <div className="w-24 h-24 rounded-xl bg-stone-100 overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-stone-900 mb-1">{item.name}</h4>
                    <p className="text-sm text-stone-500 mb-3">${item.price}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-stone-100 rounded-full">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button onClick={() => onRemoveFromCart(item.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t bg-stone-50">
            <div className="flex justify-between mb-2">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-medium">${cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-6">
              <span className="text-stone-500">Envío</span>
              <span className="font-medium text-emerald-600">Gratis</span>
            </div>
            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <button className="w-full bg-gradient-to-r from-stone-900 to-stone-700 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg">
              Finalizar compra
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

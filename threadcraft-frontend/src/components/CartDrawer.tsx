import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cart, updateQuantity, removeItem } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      
      {/* 1. THE BACKDROP - Clicking this closes the cart */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer"
        onClick={onClose}
      ></div>

      {/* 2. THE DRAWER PANEL - Clicking inside does nothing to close it */}
      <div className="relative w-full max-w-md h-screen bg-[#18181B] border-l border-white/10 shadow-2xl flex flex-col animate-slide-in-right">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
          <h2 className="font-sora font-bold text-xl text-white">
            Your Cart ({cart?.items?.length || 0})
          </h2>
          <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {!cart?.items || cart.items.length === 0 ? (
            <div className="text-center mt-10">
              <p className="text-[#A0A0A6] font-mono mb-4">Your cart is empty.</p>
              <button onClick={onClose} className="text-[#FF7A00] hover:underline font-mono text-sm">
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.items.map((item: any) => (
              <div key={item.id} className="flex gap-4 bg-[#1C1B22] border border-white/10 rounded-xl p-3">
                {/* Image */}
                <div className="w-20 h-24 bg-[#141318] rounded-lg overflow-hidden flex-shrink-0">
                  {item.variant.design.images?.[0] ? (
                    <img 
                      src={item.variant.design.images[0]} 
                      alt={item.variant.design.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#A0A0A6]">No Img</div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-sora font-bold text-white text-sm">{item.variant.design.name}</h3>
                    <p className="text-[#A0A0A6] text-xs mt-1 font-mono">
                      {item.variant.color} / {item.variant.size}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-[#141318] rounded-lg border border-white/10 px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-white hover:text-[#FF7A00]">
                        <Minus size={14} />
                      </button>
                      <span className="text-white text-sm font-mono w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-white hover:text-[#FF7A00]">
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button onClick={() => removeItem(item.id)} className="text-[#FF6B4A] hover:text-white transition-colors p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart?.items && cart.items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#18181B] shrink-0">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[#A0A0A6] font-mono text-sm">Subtotal</span>
              <span className="font-mono text-white font-bold text-lg">
                {Number(cart.subtotal || 0).toLocaleString()} RWF
              </span>
            </div>
            <Link 
              to="/checkout" 
              onClick={onClose}
              className="block w-full text-center bg-white text-black font-bold uppercase tracking-widest text-sm py-4 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
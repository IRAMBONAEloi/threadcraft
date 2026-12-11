import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../api/orders';
import { Lock, ChevronLeft, CheckCircle2 } from 'lucide-react';

export default function Checkout() {
  const { cart, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form State matching the screenshot
  const [formData, setFormData] = useState({
    email: user?.email || '',
    name: user ? `${user.firstName} ${user.lastName}` : '',
    phone: '',
    street: '',
    apt: '',
    province: '',
    district: '',
    sector: '',
    instructions: '',
    country: 'Rwanda',
    paymentMethod: 'MOMO',
    postalCode: '00000' // Hidden default
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl font-sora font-bold mb-4">Your cart is empty</h2>
          <Link to="/shop" className="bg-white text-black px-6 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-colors inline-block">
            Go Shopping
          </Link>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const order = await ordersApi.checkout({
        shippingAddress: { 
          street: formData.street, 
          city: formData.district, // using district as city
          state: formData.province, // using province as state
          postalCode: formData.postalCode, 
          country: 'RW' 
        },
        paymentMethod: formData.paymentMethod,
        guestEmail: user ? undefined : formData.email,
        guestPhone: user ? undefined : formData.phone,
        // You can append instructions to the address if your backend supports it
      });
      
      await refreshCart();
      navigate('/order-success', { state: { order } });
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Checkout failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  const shippingCost = 2000;
  const subtotal = Number(cart.subtotal);
  const total = subtotal + shippingCost;

  return (
    <div className="min-h-screen bg-[#18181B] text-white pt-10 pb-24 selection:bg-[#FF7A00] selection:text-black">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <Link to="/shop" className="flex items-center gap-2 text-sm font-mono text-[#A0A0A6] hover:text-white transition-colors">
            <ChevronLeft size={16} /> BACK TO BAG
          </Link>
          <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A6]">
            <Lock size={14} /> SECURE CHECKOUT
          </div>
        </div>

        <h1 className="font-sora font-extrabold text-5xl md:text-7xl tracking-tighter uppercase mb-2">Checkout</h1>
        <p className="font-mono text-[#A0A0A6] mb-6 text-sm tracking-widest uppercase">
          {user ? 'EXPRESS CHECKOUT' : 'GUEST CHECKOUT — NO ACCOUNT REQUIRED'}
        </p>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12 font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2 text-white">
            <span className="w-6 h-6 rounded-full border border-white flex items-center justify-center">1</span>
            SHIPPING
          </div>
          <div className="w-12 h-px bg-white/20"></div>
          <div className="flex items-center gap-2 text-[#6C6C74]">
            <span className="w-6 h-6 rounded-full border border-[#6C6C74] flex items-center justify-center">2</span>
            METHOD
          </div>
          <div className="w-12 h-px bg-white/20"></div>
          <div className="flex items-center gap-2 text-[#6C6C74]">
            <span className="w-6 h-6 rounded-full border border-[#6C6C74] flex items-center justify-center">3</span>
            PAYMENT
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN - FORM */}
          <div className="lg:col-span-2">
            {error && <div className="bg-[#FF6B4A]/10 text-[#FF6B4A] p-4 rounded-xl mb-6 border border-[#FF6B4A]/20">{error}</div>}

            <form id="checkoutForm" onSubmit={handleSubmit} className="space-y-10">
              
              {/* 1. CONTACT & SHIPPING */}
              <div>
                <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold">1</div>
                    <h2 className="font-sora font-bold text-lg uppercase tracking-wide">Contact & Shipping</h2>
                  </div>
                  <span className="text-xs font-mono text-[#6C6C74]">IN PROGRESS</span>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Email *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]" placeholder="you@example.com" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Customer Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Phone Number *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]" placeholder="+250 788 000 000" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Street Address / Plot Number *</label>
                    <input required type="text" name="street" value={formData.street} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]" placeholder="e.g., KG 11 Ave, KK 9 St" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Apt, Suite, Sector (Optional)</label>
                    <input type="text" name="apt" value={formData.apt} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Province *</label>
                      <select required name="province" value={formData.province} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00] appearance-none">
                        <option value="">Select province</option>
                        <option value="Kigali">Kigali</option>
                        <option value="Northern">Northern</option>
                        <option value="Southern">Southern</option>
                        <option value="Eastern">Eastern</option>
                        <option value="Western">Western</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">District *</label>
                      <select required name="district" value={formData.district} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00] appearance-none">
                        <option value="">Select district</option>
                        <option value="Gasabo">Gasabo</option>
                        <option value="Kicukiro">Kicukiro</option>
                        <option value="Nyarugenge">Nyarugenge</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Sector *</label>
                    <select required name="sector" value={formData.sector} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00] appearance-none">
                      <option value="">Select sector</option>
                      <option value="Remera">Remera</option>
                      <option value="Kimironko">Kimironko</option>
                      <option value="Kimironko">Kagarama</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Delivery Instructions (Optional)</label>
                    <textarea name="instructions" value={formData.instructions} onChange={handleChange} rows={3} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00] resize-none" placeholder="e.g., Near the MTN service center"></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Country</label>
                    <input disabled type="text" value="Rwanda" className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-[#6C6C74] outline-none" />
                  </div>
                </div>
              </div>

              {/* 2. PAYMENT METHOD (Hidden but linked for form submission) */}
              <div className="pt-6">
                <label className="block text-xs font-mono text-[#A0A0A6] mb-2 uppercase">Payment Method</label>
                <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="w-full bg-[#141318] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-[#FF7A00]">
                  <option value="MOMO">MTN Mobile Money</option>
                  <option value="AIRTEL_MONEY">Airtel Money</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="CASH">Cash on Delivery</option>
                </select>
              </div>

              <button 
                type="submit" 
                form="checkoutForm"
                disabled={isSubmitting}
                className="w-full bg-white text-black font-extrabold uppercase tracking-widest text-sm py-4 rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 mt-4"
              >
                {isSubmitting ? 'Processing...' : 'Continue to Shipping'}
              </button>

            </form>
          </div>

          {/* RIGHT COLUMN - ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-[#141318] border border-white/10 rounded-2xl p-6 sticky top-24">
              <h2 className="font-sora font-bold text-lg uppercase tracking-widest mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-[#18181B] rounded-lg overflow-hidden flex-shrink-0 relative border border-white/5">
                      {item.variant.design.images?.[0] ? (
                        <img src={item.variant.design.images[0]} alt="Product" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-[#A0A0A6]">Img</div>
                      )}
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-white text-black rounded-full flex items-center justify-center text-[10px] font-bold">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <p className="font-sora font-bold text-sm text-white line-clamp-1">{item.variant.design.name}</p>
                      <p className="text-[10px] font-mono text-[#A0A0A6] uppercase mt-1">
                        COLOR {item.variant.color} · SIZE {item.variant.size}
                      </p>
                      <p className="font-mono text-sm text-white mt-1">
                        {(Number(item.unitPrice) * item.quantity).toLocaleString()} RWF
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3 mb-6 font-mono text-sm">
                <div className="flex justify-between text-[#A0A0A6]">
                  <span>Subtotal</span>
                  <span className="text-white">{subtotal.toLocaleString()} RWF</span>
                </div>
                <div className="flex justify-between text-[#A0A0A6]">
                  <span>Shipping</span>
                  <span className="text-white">{shippingCost.toLocaleString()} RWF</span>
                </div>
                <div className="flex justify-between text-[#A0A0A6]">
                  <span>Tax (est.)</span>
                  <span className="text-white">0 RWF</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-white/10 mt-3 font-sora">
                  <span>Total</span>
                  <span>{total.toLocaleString()} RWF</span>
                </div>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Coupon code" 
                  className="flex-1 bg-[#18181B] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#FF7A00]"
                />
                <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 uppercase font-mono">
                  Apply
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/admin';
import { X, Package, MapPin, CreditCard, User } from 'lucide-react';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null); // For the modal

  async function fetchOrders() {
    try {
      const data = await adminApi.getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  async function handleUpdateStatus(orderId: string, status: string, paymentStatus: string, e: React.MouseEvent) {
    e.stopPropagation(); // Prevent the row click from firing when clicking the button
    setUpdating(orderId);
    try {
      await adminApi.updateOrderStatus(orderId, { status, paymentStatus });
      await fetchOrders(); 
      
      // If the modal is open for this order, update the selected order state too
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status, paymentStatus });
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update order status');
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">
      Loading orders...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      
      {/* Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="flex justify-between items-end mb-10">
          <div>
            <Link to="/admin" className="text-[#A0A0A6] text-sm hover:text-white mb-2 block transition-colors">← Back to Dashboard</Link>
            <h1 className="font-sora font-bold text-3xl text-white">Orders</h1>
          </div>
        </div>

        {/* Glassmorphism Table */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-[#A0A0A6] text-xs font-mono uppercase tracking-widest border-b border-white/10">
              <tr>
                <th className="p-4 pl-6">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
                <th className="p-4 pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((order) => (
                <tr 
                  key={order.id} 
                  onClick={() => setSelectedOrder(order)}
                  className="hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="p-4 pl-6">
                    <p className="font-mono text-white group-hover:text-[#FF7A00] transition-colors">{order.orderNumber}</p>
                    <p className="text-xs text-[#6C6C74]">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </td>
                  <td className="p-4 text-[#A0A0A6]">
                    {order.user ? `${order.user.firstName} ${order.user.lastName}` : (
                      <span className="text-xs">Guest: {order.guestEmail}</span>
                    )}
                  </td>
                  <td className="p-4 font-mono text-[#FF7A00]">
                    {Number(order.total).toLocaleString()} RWF
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border backdrop-blur-sm ${
                      order.status === 'DELIVERED' ? 'border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10' :
                      order.status === 'SHIPPED' ? 'border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10' :
                      order.status === 'PAID' ? 'border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10' :
                      order.status === 'CANCELLED' ? 'border-[#FF6B4A]/30 text-[#FF6B4A] bg-[#FF6B4A]/10' :
                      'border-white/20 text-[#A0A0A6] bg-white/5'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border backdrop-blur-sm ${
                      order.paymentStatus === 'PAID' ? 'border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10' :
                      order.paymentStatus === 'REFUNDED' ? 'border-[#FF6B4A]/30 text-[#FF6B4A] bg-[#FF6B4A]/10' :
                      'border-white/20 text-[#A0A0A6] bg-white/5'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 pr-6 space-x-2">
                    {order.paymentStatus === 'PENDING' && (
                      <button 
                        onClick={(e) => handleUpdateStatus(order.id, 'PAID', 'PAID', e)}
                        disabled={updating === order.id}
                        className="bg-[#FF7A00]/10 hover:bg-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono uppercase px-3 py-1.5 rounded-md border border-[#FF7A00]/20 transition-colors"
                      >
                        {updating === order.id ? '...' : 'Mark Paid'}
                      </button>
                    )}
                    {order.status === 'PAID' && (
                      <button 
                        onClick={(e) => handleUpdateStatus(order.id, 'SHIPPED', 'PAID', e)}
                        disabled={updating === order.id}
                        className="bg-[#FF7A00]/10 hover:bg-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono uppercase px-3 py-1.5 rounded-md border border-[#FF7A00]/20 transition-colors"
                      >
                        {updating === order.id ? '...' : 'Mark Shipped'}
                      </button>
                    )}
                    {order.status === 'SHIPPED' && (
                      <button 
                        onClick={(e) => handleUpdateStatus(order.id, 'DELIVERED', 'PAID', e)}
                        disabled={updating === order.id}
                        className="bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase px-3 py-1.5 rounded-md border border-white/20 transition-colors"
                      >
                        {updating === order.id ? '...' : 'Mark Delivered'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#A0A0A6] font-mono">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* --- SLIDE-OVER MODAL (DRAWER) --- */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedOrder(null)}
          ></div>

          {/* Drawer Panel */}
          <div className="relative w-full max-w-md h-full bg-[#18181B] border-l border-white/10 shadow-2xl flex flex-col animate-slide-in-right">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="font-sora font-bold text-xl text-white">Order Details</h2>
                <p className="font-mono text-[#A0A0A6] text-sm mt-1">{selectedOrder.orderNumber}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
              
              {/* Customer Info */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A0A0A6] mb-4">
                  <User size={14} /> Customer Information
                </h3>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <p className="text-white font-medium">
                    {selectedOrder.user ? `${selectedOrder.user.firstName} ${selectedOrder.user.lastName}` : 'Guest Checkout'}
                  </p>
                  <p className="text-[#A0A0A6] text-sm mt-1">{selectedOrder.user?.email || selectedOrder.guestEmail}</p>
                  {selectedOrder.guestPhone && <p className="text-[#A0A0A6] text-sm mt-1">{selectedOrder.guestPhone}</p>}
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A0A0A6] mb-4">
                  <MapPin size={14} /> Shipping Address
                </h3>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-sm text-[#A0A0A6] leading-relaxed">
                  {selectedOrder.shippingAddress ? (
                    <>
                      <p>{selectedOrder.shippingAddress.street}</p>
                      <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}</p>
                      <p>{selectedOrder.shippingAddress.country}</p>
                    </>
                  ) : (
                    <p>No address provided</p>
                  )}
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A0A0A6] mb-4">
                  <Package size={14} /> Items Purchased
                </h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center bg-white/5 rounded-xl p-4 border border-white/5">
                      <div>
                        <p className="text-white font-medium text-sm">{item.design.name}</p>
                        <p className="text-[#A0A0A6] text-xs mt-0.5">Size: {item.sizeSnapshot} | Color: {item.colorSnapshot}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[#FF7A00] text-sm">{Number(item.unitPrice).toLocaleString()} RWF</p>
                        <p className="text-[#A0A0A6] text-xs mt-0.5">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Summary */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A0A0A6] mb-4">
                  <CreditCard size={14} /> Payment Summary
                </h3>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 space-y-2 text-sm">
                  <div className="flex justify-between text-[#A0A0A6]">
                    <span>Subtotal</span>
                    <span className="font-mono">{Number(selectedOrder.subtotal).toLocaleString()} RWF</span>
                  </div>
                  {Number(selectedOrder.discountAmount) > 0 && (
                    <div className="flex justify-between text-[#FF6B4A]">
                      <span>Discount</span>
                      <span className="font-mono">-{Number(selectedOrder.discountAmount).toLocaleString()} RWF</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#A0A0A6]">
                    <span>Shipping</span>
                    <span className="font-mono">{Number(selectedOrder.shippingCost).toLocaleString()} RWF</span>
                  </div>
                  <div className="flex justify-between text-[#A0A0A6]">
                    <span>Tax</span>
                    <span className="font-mono">{Number(selectedOrder.tax).toLocaleString()} RWF</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 mt-2 flex justify-between text-white font-bold">
                    <span>Total</span>
                    <span className="font-mono text-[#FF7A00]">{Number(selectedOrder.total).toLocaleString()} RWF</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Drawer Footer (Actions) */}
            <div className="p-6 border-t border-white/10 bg-[#18181B]">
              <p className="text-xs text-[#A0A0A6] font-mono uppercase tracking-widest mb-3">Update Status</p>
              <div className="flex gap-3 flex-wrap">
                {selectedOrder.paymentStatus === 'PENDING' && (
                  <button 
                    onClick={(e) => handleUpdateStatus(selectedOrder.id, 'PAID', 'PAID', e)}
                    className="flex-1 bg-[#FF7A00] text-black font-bold uppercase tracking-wider text-xs py-3 rounded-xl hover:bg-[#FF7A00]/90 transition-colors"
                  >
                    Mark Paid
                  </button>
                )}
                {selectedOrder.status === 'PAID' && (
                  <button 
                    onClick={(e) => handleUpdateStatus(selectedOrder.id, 'SHIPPED', 'PAID', e)}
                    className="flex-1 bg-[#FF7A00] text-white font-bold uppercase tracking-wider text-xs py-3 rounded-xl hover:bg-[#FF7A00]/90 transition-colors"
                  >
                    Mark Shipped
                  </button>
                )}
                {selectedOrder.status === 'SHIPPED' && (
                  <button 
                    onClick={(e) => handleUpdateStatus(selectedOrder.id, 'DELIVERED', 'PAID', e)}
                    className="flex-1 bg-white text-black font-bold uppercase tracking-wider text-xs py-3 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Mark Delivered
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
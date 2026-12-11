import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../api/orders';
import { Navigate, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle2, Clock } from 'lucide-react';

export default function Account() {
  const { user, isAuthenticated, logout } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;

    async function fetchOrders() {
      try {
        const data = await ordersApi.getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Helper to render the timeline steps
  const renderTimeline = (status: string) => {
    const steps = [
      { key: 'PENDING', label: 'Pending', icon: Clock },
      { key: 'PAID', label: 'Paid', icon: CheckCircle2 },
      { key: 'SHIPPED', label: 'Shipped', icon: Truck },
      { key: 'DELIVERED', label: 'Delivered', icon: Package },
    ];

    const statusOrder = ['PENDING', 'PAID', 'SHIPPED', 'DELIVERED'];
    const currentIndex = statusOrder.indexOf(status);
    
    // 1. Handle Cancelled/Refunded Orders
    if (status === 'CANCELLED' || status === 'REFUNDED') {
      return (
        <div className="flex items-center gap-2 text-[#FF6B4A] font-mono text-sm mt-4 p-3 bg-[#FF6B4A]/10 rounded-lg border border-[#FF6B4A]/20">
          <span>This order was {status.toLowerCase()}.</span>
        </div>
      );
    }

    // 2. Handle DELIVERED Orders (Collapse the timeline)
    if (status === 'DELIVERED') {
      return (
        <div className="flex items-center justify-between w-full mt-6 p-4 bg-[#3EE3A6]/5 border border-[#3EE3A6]/20 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#3EE3A6] text-black flex items-center justify-center">
              <CheckCircle2 size={16} />
            </div>
            <div>
              <p className="text-[#3EE3A6] font-bold text-sm">Order Delivered</p>
              <p className="text-[#A0A0A6] text-xs">Thank you for shopping with GURAfaster.</p>
            </div>
          </div>
          <Link to="/shop" className="text-xs font-mono text-white hover:text-[#3EE3A6] underline transition-colors">
            Shop Again
          </Link>
        </div>
      );
    }

    // 3. Handle Active Orders (Show the timeline)
    return (
      <div className="flex items-center justify-between w-full mt-6 relative">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-white/10 z-0"></div>
        
        {/* Progress Line */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#3EE3A6] z-0 transition-all duration-1000"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        ></div>

        {steps.map((step, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const Icon = step.icon;

          return (
            <div key={step.key} className="relative z-10 flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isActive ? 'bg-[#3EE3A6] text-black' : 'bg-[#18181B] border-2 border-white/20 text-white/20'
              } ${isCurrent ? 'ring-4 ring-[#3EE3A6]/20' : ''}`}>
                <Icon size={14} className={isActive ? 'text-black' : 'text-current'} />
              </div>
              <span className={`text-[10px] font-mono uppercase tracking-widest ${isActive ? 'text-white' : 'text-[#6C6C74]'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8B6BFF]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="font-sora font-bold text-3xl text-white">My Account</h1>
            <p className="text-[#A0A0A6] mt-1">Welcome back, {user?.firstName}</p>
          </div>
          <button onClick={logout} className="text-sm font-mono text-[#FF6B4A] hover:text-white transition-colors">
            Sign Out
          </button>
        </div>

        {/* Order History */}
        <h2 className="font-sora font-bold text-xl text-white mb-6">Order History</h2>
        
        {loading ? (
          <p className="text-[#A0A0A6] font-mono animate-pulse">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center">
            <p className="text-[#A0A0A6] mb-4">You haven't placed any orders yet.</p>
            <Link to="/" className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                
                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                  <div>
                    <p className="font-mono text-sm text-[#A0A0A6] mb-1">Order {order.orderNumber}</p>
                    <p className="text-xs text-[#6C6C74]">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-mono text-[#3EE3A6] font-bold text-lg">
                      {Number(order.total).toLocaleString()} RWF
                    </p>
                    <p className="text-xs text-[#A0A0A6]">{order.items.length} item(s)</p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-8">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-3">
                        <span className="text-[#A0A0A6] font-mono">{item.quantity}x</span>
                        <span className="text-white">{item.design.name}</span>
                        <span className="text-[#6C6C74] text-xs">({item.sizeSnapshot})</span>
                      </div>
                      <span className="font-mono text-[#A0A0A6]">
                        {(Number(item.unitPrice) * item.quantity).toLocaleString()} RWF
                      </span>
                    </div>
                  ))}
                </div>

                {/* Visual Timeline */}
                {renderTimeline(order.status)}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
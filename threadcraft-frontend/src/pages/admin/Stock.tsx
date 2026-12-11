import { useEffect, useState } from 'react';
import { adminApi } from '../../api/admin';
import { Package, Plus, Minus } from 'lucide-react';

export default function AdminStock() {
  const [designs, setDesigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  async function fetchStock() {
    try {
      const data = await adminApi.getAllStock();
      setDesigns(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStock();
  }, []);

  async function handleRestock(variantId: string, amount: number) {
    setUpdating(variantId);
    try {
      await adminApi.updateStock(variantId, { quantity: amount, type: 'RESTOCK', reason: 'Manual admin restock' });

      setDesigns(prevDesigns => prevDesigns.map(design => ({
        ...design,
        variants: design.variants.map((variant: any) => variant.id === variantId ? { ...variant, currentStock: variant.currentStock + amount } : variant)
      })));

      const freshData = await adminApi.getAllStock();
      setDesigns(freshData);
      
    } catch (err) {
      console.error(err);
      alert('Failed to update stock');
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">Loading inventory...</div>;

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="font-sora font-bold text-3xl text-white">Inventory & Stock</h1>
            <p className="text-[#A0A0A6] mt-1">Manage stock for all product variants</p>
          </div>
        </div>

        <div className="space-y-6">
          {designs.map((design) => (
            <div key={design.id} className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
              
              {/* Product Header */}
              <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-white/[0.02]">
                <div className="bg-white/10 p-3 rounded-xl text-[#FF7A00]">
                  <Package size={24} />
                </div>
                <div>
                  <h2 className="font-sora font-bold text-xl text-white">{design.name}</h2>
                  <p className="text-[#A0A0A6] text-sm font-mono mt-0.5">
                    {design.category?.name || 'Uncategorized'} • {design.variants.length} variants
                  </p>
                </div>
              </div>

              {/* Variants Table */}
              <table className="w-full text-left text-sm">
                <thead className="bg-transparent text-[#A0A0A6] text-xs font-mono uppercase tracking-widest border-b border-white/5">
                  <tr>
                    <th className="p-4 pl-6">Variant (Size / Color)</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">Current Stock</th>
                    <th className="p-4 pr-6 text-right">Quick Restock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {design.variants.map((variant: any) => (
                    <tr key={variant.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 pl-6">
                        <span className="text-white font-medium">{variant.size}</span>
                        <span className="text-[#A0A0A6] mx-2">/</span>
                        <span className="text-[#A0A0A6]">{variant.color}</span>
                      </td>
                      <td className="p-4 font-mono text-[#A0A0A6]">{variant.sku}</td>
                      <td className="p-4">
                        <span className={`font-mono font-bold text-lg ${
                          variant.currentStock === 0 ? 'text-[#FF6B4A]' : 
                          variant.currentStock <= variant.minStockThreshold ? 'text-[#D4FF00]' : 
                          'text-[#FF7A00]'
                        }`}>
                          {variant.currentStock}
                        </span>
                        {variant.currentStock <= variant.minStockThreshold && variant.currentStock > 0 && (
                          <span className="ml-3 text-[10px] font-mono uppercase bg-[#D4FF00]/10 text-[#D4FF00] px-2 py-0.5 rounded border border-[#D4FF00]/20">
                            Low Stock
                          </span>
                        )}
                        {variant.currentStock === 0 && (
                          <span className="ml-3 text-[10px] font-mono uppercase bg-[#FF6B4A]/10 text-[#FF6B4A] px-2 py-0.5 rounded border border-[#FF6B4A]/20">
                            Out of Stock
                          </span>
                        )}
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleRestock(variant.id, 1)}
                            disabled={updating === variant.id}
                            className="bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-md transition-colors"
                            title="Add 1"
                          >
                            <Plus size={16} />
                          </button>
                          <button 
                            onClick={() => handleRestock(variant.id, 10)}
                            disabled={updating === variant.id}
                            className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-md text-xs font-bold transition-colors"
                            title="Add 10"
                          >
                            +10
                          </button>
                          <button 
                            onClick={() => handleRestock(variant.id, 50)}
                            disabled={updating === variant.id}
                            className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-md text-xs font-bold transition-colors"
                            title="Add 50"
                          >
                            +50
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          
          {designs.length === 0 && (
            <div className="text-center text-[#A0A0A6] font-mono p-12 bg-white/5 rounded-2xl border border-white/10">
              No products found. Add some products first.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
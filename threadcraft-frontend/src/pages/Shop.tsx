import { useEffect, useState } from 'react';
import { productsApi } from '../api/products';
import ProductCard from '../components/ProductCard';
import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States (Initialize category from URL if it exists)
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All Products');
  const [priceRange, setPriceRange] = useState(65000);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  
  // Sort States
  const [sortBy, setSortBy] = useState('featured');
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await productsApi.getAll();
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Filter Logic
  const filteredProducts = products.filter(product => {
    // Category Filter
    if (selectedCategory !== 'All Products' && product.category.name !== selectedCategory) return false;
    
    // Price Filter
    if (Number(product.basePrice) > priceRange) return false;
    
    // Size Filter
    if (selectedSize) {
      const hasSize = product.variants.some((v: any) => v.size === selectedSize);
      if (!hasSize) return false;
    }
    
    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return Number(a.basePrice) - Number(b.basePrice);
    if (sortBy === 'price-high') return Number(b.basePrice) - Number(a.basePrice);
    if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0; // 'featured' = default order
  });

  const categories = ['All Products', 'Graphic', 'Minimalist', 'Limited Drops'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  if (loading) return <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">Loading collection...</div>;

  return (
    <div className="min-h-screen bg-[#18181B] text-white pt-20">
      
      {/* HERO SECTION */}
      <div className="text-center py-20 border-b border-white/5">
        <p className="font-mono text-[#A0A0A6] text-sm tracking-widest uppercase mb-4">SHOP</p>
        <h1 className="font-sora font-extrabold text-6xl md:text-8xl tracking-tighter uppercase mb-4">
          {selectedCategory === 'All Products' ? 'The collection' : selectedCategory}
        </h1>
        <p className="text-[#A0A0A6]">Streetwear, printed in small batches.</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-10">
          
          {/* Categories */}
          <div>
            <h3 className="font-sora font-bold text-sm tracking-widest uppercase mb-4 text-white">Categories</h3>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-sm w-full text-left py-1 transition-colors ${selectedCategory === cat ? 'text-white font-bold' : 'text-[#A0A0A6] hover:text-white'}`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-sora font-bold text-sm tracking-widest uppercase mb-4 text-white">Price Range</h3>
            <input 
              type="range" 
              min="0" 
              max="100000" 
              step="5000"
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[#FF7A00] mb-2"
            />
            <div className="flex justify-between text-xs font-mono text-[#A0A0A6]">
              <span>0 RWF</span>
              <span>{priceRange.toLocaleString()} RWF</span>
            </div>
          </div>

          {/* Size */}
          <div>
            <h3 className="font-sora font-bold text-sm tracking-widest uppercase mb-4 text-white">Size</h3>
            <div className="flex flex-wrap gap-2">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono border transition-colors ${
                    selectedSize === size 
                      ? 'bg-white text-black border-white' 
                      : 'border-white/20 text-[#A0A0A6] hover:border-white/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div>
            <h3 className="font-sora font-bold text-sm tracking-widest uppercase mb-4 text-white">Availability</h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-transparent text-[#FF7A00] focus:ring-0" />
              <span className="text-sm text-[#A0A0A6]">In stock only</span>
            </label>
          </div>

        </aside>

        {/* PRODUCT GRID */}
        <div className="flex-1">
          
          {/* Top Bar (Sort) */}
          <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4 relative">
            <p className="text-sm font-mono text-[#A0A0A6]">{filteredProducts.length} Products</p>
            
            <div className="flex items-center gap-2 text-sm font-mono text-[#A0A0A6] relative">
              <span>Sort:</span>
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center gap-1 text-white hover:text-[#FF7A00] transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
              >
                {sortBy === 'featured' && 'Featured'}
                {sortBy === 'newest' && 'Newest'}
                {sortBy === 'price-low' && 'Price: Low to High'}
                {sortBy === 'price-high' && 'Price: High to Low'}
                <ChevronDown size={14} className={`transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isSortOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-[#18181B] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
                  {[
                    { label: 'Featured', value: 'featured' },
                    { label: 'Newest', value: 'newest' },
                    { label: 'Price: Low to High', value: 'price-low' },
                    { label: 'Price: High to Low', value: 'price-high' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setIsSortOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${sortBy === option.value ? 'text-[#FF7A00]' : 'text-white'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#A0A0A6] font-mono">No products match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
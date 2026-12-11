import { useEffect, useState } from 'react';
import { adminApi } from '../../api/admin';
import { Plus, X, Package, Tag, UploadCloud } from 'lucide-react';

export default function AdminProducts() {
  const [designs, setDesigns] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
    
  // Create Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [colors, setColors] = useState('Black, White');
  const [sizes, setSizes] = useState('S, M, L, XL');

  // Edit Drawer State
  const [selectedDesign, setSelectedDesign] = useState<any | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  async function fetchData() {
    try {
      const [designsData, categoriesData] = await Promise.all([
        adminApi.getAllDesigns(),
        adminApi.getAllCategories()
      ]);
      setDesigns(designsData);
      setCategories(categoriesData);
      if (categoriesData.length > 0 && !categoryId) setCategoryId(categoriesData[0].id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // --- IMAGE UPLOAD ---
  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await adminApi.uploadImage(file);
      if (selectedDesign) {
         // If in Edit mode, update the selected design
         setSelectedDesign({...selectedDesign, images: [url]});
      } else {
         // If in Create mode, set the image URL state
         setImageUrl(url);
      }
    } catch (err) {
      alert('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  }

  // --- CREATE PRODUCT ---
  async function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const colorsArray = colors.split(',').map(c => c.trim()).filter(Boolean);
      const sizesArray = sizes.split(',').map(s => s.trim()).filter(Boolean);

      await adminApi.createDesign({
        name,
        description,
        basePrice: Number(basePrice),
        categoryId,
        colors: colorsArray,
        sizes: sizesArray,
        imageUrl: imageUrl || undefined
      });

      setName('');
      setDescription('');
      setBasePrice('');
      setImageUrl('');
      setIsModalOpen(false);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to create product');
    } finally {
      setIsSubmitting(false);
    }
  }

  // --- UPDATE PRODUCT ---
  async function handleUpdateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await adminApi.updateDesign(selectedDesign.id, {
        name: selectedDesign.name,
        description: selectedDesign.description,
        basePrice: Number(selectedDesign.basePrice),
        categoryId: selectedDesign.categoryId,
        imageUrl: selectedDesign.images?.[0] || '',
      });
      setSelectedDesign(null);
      fetchData();
    } catch (err) {
      alert('Failed to update product');
    } finally {
      setIsUpdating(false);
    }
  }

  if (loading) return <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">Loading products...</div>;

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="font-sora font-bold text-3xl text-white">Products</h1>
            <p className="text-[#A0A0A6] mt-1">Manage your store's catalog</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all flex items-center gap-2"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((design) => (
            <div 
              key={design.id} 
              onClick={() => setSelectedDesign(design)}
              className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden cursor-pointer hover:border-white/30 transition-all"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-white/10 p-3 rounded-xl text-[#FF7A00]">
                    <Package size={24} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white px-2.5 py-1 rounded-md">
                    {design.category?.name || 'Uncategorized'}
                  </span>
                </div>
                <h3 className="font-sora font-bold text-xl text-white mb-2">{design.name}</h3>
                <p className="font-mono text-[#FF7A00] mb-4">{Number(design.basePrice).toLocaleString()} RWF</p>
                
                <div className="flex items-center gap-2 text-xs text-[#A0A0A6] font-mono border-t border-white/10 pt-4">
                  <Tag size={14} />
                  {design.variants.length} Variants
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CREATE PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-md h-full bg-[#18181B] border-l border-white/10 shadow-2xl flex flex-col animate-slide-in-right">
            
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-sora font-bold text-xl text-white">Add New Product</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
              {error && <div className="bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded mb-6 text-sm border border-[#FF6B4A]/20">{error}</div>}
              
              <form id="createProductForm" onSubmit={handleCreateSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Product Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" placeholder="e.g. Shadow Street Tee" />
                </div>
                
                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Price (RWF)</label>
                  <input type="number" value={basePrice} onChange={e => setBasePrice(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" placeholder="35000" />
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Category</label>
                  <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00] appearance-none">
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-[#18181B]">{c.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00] resize-none" placeholder="Product details..."></textarea>
                </div>

                {/* CLOUDINARY IMAGE UPLOAD */}
                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Product Image</label>
                  {imageUrl && (
                    <div className="w-full h-32 bg-[#141318] rounded-xl mb-2 overflow-hidden border border-white/10 relative">
                      <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                      <button onClick={() => setImageUrl('')} className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-red-500 transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  <div className="relative border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:border-[#FF7A00] transition-colors group">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      disabled={isUploading}
                    />
                    <UploadCloud className="mx-auto text-[#6C6C74] group-hover:text-[#FF7A00] mb-2 transition-colors" size={24} />
                    <p className="text-sm text-white font-medium group-hover:text-[#FF7A00]">
                      {isUploading ? 'Uploading...' : 'Click to upload image'}
                    </p>
                    <p className="text-xs text-[#A0A0A6] mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <label className="block text-sm text-[#A0A0A6] mb-2">Colors (Comma separated)</label>
                  <input type="text" value={colors} onChange={e => setColors(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" placeholder="Black, White, Coral" />
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Sizes (Comma separated)</label>
                  <input type="text" value={sizes} onChange={e => setSizes(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" placeholder="S, M, L, XL" />
                </div>
              </form>
            </div>

            <div className="p-6 border-t border-white/10">
              <button type="submit" form="createProductForm" disabled={isSubmitting} className="w-full bg-[#FF7A00] text-black font-bold uppercase tracking-widest text-sm py-4 rounded-xl hover:bg-[#FF7A00]/90 transition-colors">
                {isSubmitting ? 'Creating...' : 'Create Product'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* EDIT PRODUCT DRAWER */}
      {selectedDesign && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedDesign(null)}></div>
          <div className="relative w-full max-w-md h-full bg-[#18181B] border-l border-white/10 shadow-2xl flex flex-col animate-slide-in-right">
            
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-sora font-bold text-xl text-white">Edit Product</h2>
              <button onClick={() => setSelectedDesign(null)} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
              <form id="editProductForm" onSubmit={handleUpdateSubmit} className="space-y-5">
                
                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Product Name</label>
                  <input type="text" value={selectedDesign.name} onChange={e => setSelectedDesign({...selectedDesign, name: e.target.value})} required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Price (RWF)</label>
                  <input type="number" value={selectedDesign.basePrice} onChange={e => setSelectedDesign({...selectedDesign, basePrice: e.target.value})} required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Category</label>
                  <select 
                    value={selectedDesign.categoryId} 
                    onChange={e => setSelectedDesign({...selectedDesign, categoryId: e.target.value})} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00] appearance-none"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id} className="bg-[#18181B]">{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Description</label>
                  <textarea value={selectedDesign.description} onChange={e => setSelectedDesign({...selectedDesign, description: e.target.value})} rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00] resize-none"></textarea>
                </div>

                {/* CLOUDINARY IMAGE UPLOAD (EDIT) */}
                <div>
                  <label className="block text-sm text-[#A0A0A6] mb-2">Product Image</label>
                  {selectedDesign.images?.[0] && (
                    <div className="w-full h-32 bg-[#141318] rounded-xl mb-2 overflow-hidden border border-white/10">
                      <img src={selectedDesign.images[0]} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="relative border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:border-[#FF7A00] transition-colors group">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      disabled={isUpdating}
                    />
                    <UploadCloud className="mx-auto text-[#6C6C74] group-hover:text-[#FF7A00] mb-2 transition-colors" size={24} />
                    <p className="text-sm text-white font-medium group-hover:text-[#FF7A00]">
                      {isUpdating ? 'Uploading...' : 'Click to upload new image'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5 mt-5">
                  <p className="text-sm text-[#A0A0A6] mb-2 font-mono uppercase tracking-widest text-xs">Product Info</p>
                  <div className="bg-white/5 rounded-xl p-4 space-y-2 text-sm text-[#A0A0A6]">
                    <p><span className="text-white">Slug:</span> {selectedDesign.slug}</p>
                    <p><span className="text-white">Category:</span> {selectedDesign.category?.name}</p>
                    <p><span className="text-white">Variants:</span> {selectedDesign.variants?.length || 0} (Manage in Stock page)</p>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-white/10">
              <button type="submit" form="editProductForm" disabled={isUpdating} className="w-full bg-[#FF7A00] text-black font-bold uppercase tracking-widest text-sm py-4 rounded-xl hover:bg-[#FF7A00]/90 transition-colors">
                {isUpdating ? 'Updating...' : 'Save Changes'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
import { apiClient } from './client';

export const adminApi = {
  getDashboardStats: async () => {
    const response = await apiClient.get('/admin/dashboard');
    return response.data.data;
  },

  getAllOrders: async () => {
    const response = await apiClient.get('/admin/orders');
    return response.data.data.orders;
  },

  updateOrderStatus: async (orderId: string, data: { status: string; paymentStatus: string; note?: string }) => {
    const response = await apiClient.patch(`/admin/orders/${orderId}/status`, data);
    return response.data.data;
  },

  getAllStock: async () =>{
    const response = await apiClient.get('admin/stock');
    return response.data.data;
  },

  updateStock: async ( variantId: string, data: { quantity: number, type: 'RESTOCK'| 'ADJUSTMENT', reason?: string }) => {
    const response = await apiClient.patch(`admin/stock/${variantId}`, data);
    return response.data.data;
  },

  getAllDesigns: async () => {
    const response =  await apiClient.get('/admin/products');
    return response.data.data;
  },

  getAllCategories: async () => {
    const response = await apiClient.get('/admin/products/categories');
    return response.data.data;
  },

  createDesign: async (data: { name: string, description: string, basePrice: number, categoryId: string, colors: string[], sizes: string[], imageUrl?: string }) => {
  const response = await apiClient.post('/admin/products', data);
  return response.data.data;
 },

 updateDesign: async (id: string, data: {name: string, description: string, basePrice: number, categoryId: string, imageUrl?: string }) =>{
  const response = await apiClient.patch(`/admin/products/${id}`, data);
  return response.data.data;
 },
 toggleStaffStatus: async (staffId: string, isActive: boolean) => {
  const response = await apiClient.patch(`/admin/staff/${staffId}/status`, { isActive });
  return response.data.data;
},
    createStaff: async (data: { email: string, firstName: string, lastName: string, password: string }) => {
    const response = await apiClient.post('/admin/staff', data);
    return response.data.data;
  },

  getStaffList: async () => {
    const response = await apiClient.get('/admin/staff');
    return response.data.data;
  },

  uploadImage: async (file: any) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await apiClient.post('/admin/products/upload', formData, { headers: {'Content-Type': 'multipart/form-data' }
    });
    return response.data.data.url;
  },
};

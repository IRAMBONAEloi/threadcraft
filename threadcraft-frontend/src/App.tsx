import { Routes, Route, useLocation } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Navbar from './components/Navbar';
import AdminNavbar from './components/AdminNavbar';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import AuthCallback from './pages/AuthCallback';
import AdminGuard from './components/AdminGuard';
import Dashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AdminSettings from './pages/admin/Settings';
import { useAuth } from './context/AuthContext';
import VerifyEmail from './pages/VerifyEmail';
import AdminStaff from './pages/admin/Staff';
import AdminStock from './pages/admin/Stock';
import AdminProducts from './pages/admin/Products';
import Account from './pages/Account';
import About from './pages/About';
import Shop from './pages/Shop';
import Footer from './components/Footer';


function App() {
  const { user } = useAuth();
  const location = useLocation();


  const hideNavbar = location.pathname === '/order-success' || location.pathname === '/auth/callback' || location.pathname === '/login' || location.pathname === '/register';


  const isAdmin = user?.role === 'OWNER' || user?.role === 'STAFF';
  const showAdminNavbar = isAdmin && location.pathname.startsWith('/admin');


  
  return (
    <div className="min-h-screen flex flex-col">
      {!hideNavbar && (
        showAdminNavbar ? <AdminNavbar /> : <Navbar />
      )}
      
      <main className="flex-1">
    <Routes>
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin/>} />
      <Route path="/register" element={<Register />} />
      <Route path="/checkout" element={<Checkout/>} />
      <Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/admin" element={<AdminGuard><Dashboard /></AdminGuard>} />
      <Route path="/admin/orders" element={<AdminGuard><AdminOrders /></AdminGuard>}/>
      <Route path="/admin/settings" element={<AdminGuard><AdminSettings /></AdminGuard>} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/admin/staff" element={<AdminGuard><AdminStaff /></AdminGuard> }/>
      <Route path="/admin/stock" element={<AdminGuard><AdminStock /></AdminGuard> }/>
      <Route path="/admin/products" element={<AdminGuard><AdminProducts /></AdminGuard> }/>
      <Route path="/account" element={<Account />} />
      <Route path="/about" element={<About />} />
      <Route path="/shop" element={<Shop />} />
      
    </Routes>
    </main>
    {!hideNavbar && !location.pathname.startsWith('/admin') && !location.pathname.startsWith('/checkout') && (
        <Footer />
    )}
    </div>
  );
}

export default App;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // 2FA state
  const [requires2FA, setRequires2FA] = useState(false);
  const [userId, setUserId] = useState('');
  const [code, setCode] = useState('');

  const { verifyEmailOtp, loginWithToken } = useAuth(); 
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/admin-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Login failed');
      }

      // 1. OWNER: Requires 2FA
      if (data.data.requires2FA) {
        setRequires2FA(true);
        setUserId(data.data.userId);
      } 
      // 2. STAFF: Gets token immediately
      else if (data.data.token) {
        // THIS IS THE FIX: Use loginWithToken instead of localStorage
        await loginWithToken(data.data.token);
        navigate('/admin');
      }
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleVerify2FA(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    try {
      const result = await verifyEmailOtp(userId, code);
      if(result.user.role === 'OWNER' || result.user.role === 'STAFF') {
        navigate('/admin');
      } else {
        setError('You do not have permission to access the admin dashboard.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Invalid code');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-4">
      <div className="w-full max-w-md bg-card p-8 rounded-2xl border border-gray-800 shadow-2xl">
        <h2 className="text-2xl font-sora font-bold text-center mb-2 text-white">
          {requires2FA ? 'Admin Verification' : 'Admin Portal'}
        </h2>
        <p className="text-center text-text-dim text-sm mb-6">
          {requires2FA ? 'Enter the code sent to your email' : 'Authorized personnel only'}
        </p>

        {error && (
          <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm text-center border border-red-500/20">
            {error}
          </div>
        )}

        {!requires2FA ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-text-dim mb-1">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-bg border border-gray-700 rounded-lg p-3 text-text outline-none focus:border-violet"
              />
            </div>
            <div>
              <label className="block text-sm text-text-dim mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-bg border border-gray-700 rounded-lg p-3 text-text outline-none focus:border-violet"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-violet hover:bg-violet/90 text-white font-semibold py-3 rounded-lg transition-colors mt-2"
            >
              Secure Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify2FA} className="space-y-4">
            <div>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                maxLength={6}
                className="w-full bg-bg border border-gray-700 rounded-lg p-3 text-text text-center text-2xl tracking-widest outline-none focus:border-violet"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-mint hover:bg-mint/90 text-bg font-semibold py-3 rounded-lg transition-colors"
            >
              Verify & Enter Dashboard
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
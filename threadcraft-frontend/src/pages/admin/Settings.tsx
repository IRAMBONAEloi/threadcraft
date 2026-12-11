import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../api/auth';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await authApi.changePassword({ currentPassword, newPassword });
      setSuccess('Password updated successfully! Logging you out...');
      
      setTimeout(async () => {
        await logout();
        navigate('/admin/login');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8B6BFF]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        
        <div className="mb-10">
          <h1 className="font-sora font-bold text-3xl text-white">Settings & Security</h1>
          <p className="text-[#A0A0A6] mt-1">Manage your account credentials</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 p-8">
          
          <div className="mb-8 border-b border-white/10 pb-6">
            <h2 className="text-white font-bold text-xl mb-1">{user?.firstName} {user?.lastName}</h2>
            <p className="text-[#A0A0A6] font-mono text-sm">{user?.email}</p>
            <span className="inline-block mt-3 text-[10px] font-mono uppercase tracking-widest bg-[#8B6BFF]/20 text-[#8B6BFF] px-2.5 py-1 rounded-md border border-[#8B6BFF]/30">
              {user?.role}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <h3 className="text-white font-bold text-lg mb-4">Change Password</h3>
            
            {error && <div className="bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded-xl text-sm border border-[#FF6B4A]/20">{error}</div>}
            {success && <div className="bg-[#3EE3A6]/10 text-[#3EE3A6] p-3 rounded-xl text-sm border border-[#3EE3A6]/20">{success}</div>}

            <div>
              <label className="block text-sm text-[#A0A0A6] mb-2">Current Password</label>
              <input 
                type="password" 
                value={currentPassword} 
                onChange={e => setCurrentPassword(e.target.value)} 
                required 
                className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#3EE3A6]" 
              />
            </div>

            <div>
              <label className="block text-sm text-[#A0A0A6] mb-2">New Password</label>
              <input 
                type="password" 
                value={newPassword} 
                onChange={e => setNewPassword(e.target.value)} 
                required 
                minLength={8}
                className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#3EE3A6]" 
              />
              <p className="text-xs text-[#6C6C74] mt-2">Must be at least 8 characters long.</p>
            </div>

            <div className="pt-4 border-t border-white/10 mt-6">
              <button 
                type="submit" 
                disabled={loading}
                className="bg-white text-black px-8 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
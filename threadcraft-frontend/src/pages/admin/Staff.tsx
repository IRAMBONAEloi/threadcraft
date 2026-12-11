import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { UserX, UserCheck } from 'lucide-react';

interface StaffMember {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
  isActive: boolean;
}

export default function Staff() {
  const { user } = useAuth();
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function fetchStaff() {
    try {
      const data = await adminApi.getStaffList();
      setStaffList(data);
    } catch (err) {
      console.error('Failed to fetch staff');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStaff();
  }, []);

  async function handleCreateStaff(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await adminApi.createStaff({ email, firstName, lastName, password });
      setSuccess(`Staff member ${firstName} created successfully!`);
      setEmail('');
      setFirstName('');
      setLastName('');
      setPassword('');
      fetchStaff();
    } catch (err: any) {
      if (err.response?.data?.error?.details) {
        const firstError = Object.values(err.response.data.error.details).flat()[0];
        setError(firstError as string);
      } else {
        setError(err.response?.data?.error?.message || 'Failed to create staff');
      }
    }
  }

  async function handleToggleStatus(staffId: string, currentStatus: boolean) {
    setUpdatingId(staffId);
    try {
      await adminApi.toggleStaffStatus(staffId, !currentStatus);
      setStaffList(staffList.map(s => s.id === staffId ? { ...s, isActive: !currentStatus } : s));
    } catch (err) {
      alert('Failed to update staff status');
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) return <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">Loading staff...</div>;

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="font-sora font-bold text-3xl text-white mb-8">Staff Management</h1>

        {/* Create Staff Form (Only visible to OWNER) */}
        {user?.role === 'OWNER' && (
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 mb-8 shadow-2xl shadow-black/40">
            <h2 className="text-lg font-semibold mb-4 text-white">Create New Staff</h2>
            
            {error && <div className="bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded-xl mb-4 text-sm border border-[#FF6B4A]/20">{error}</div>}
            {success && <div className="bg-[#FF7A00]/10 text-[#FF7A00] p-3 rounded-xl mb-4 text-sm border border-[#FF7A00]/20">{success}</div>}

            <form onSubmit={handleCreateStaff} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First Name" required className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
              <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last Name" required className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@gurafaster.rw" required className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
              <input type="text" value={password} onChange={e => setPassword(e.target.value)} placeholder="Temporary Password" required className="w-full bg-[#141318] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FF7A00]" />
              <div className="md:col-span-2 mt-2">
                <button type="submit" className="bg-white text-black px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors">
                  Create Staff Member
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Staff List */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="p-4 pl-6 text-[#A0A0A6] font-mono text-xs uppercase tracking-widest">Name</th>
                <th className="p-4 text-[#A0A0A6] font-mono text-xs uppercase tracking-widest">Email</th>
                <th className="p-4 text-[#A0A0A6] font-mono text-xs uppercase tracking-widest">Role</th>
                <th className="p-4 text-[#A0A0A6] font-mono text-xs uppercase tracking-widest">Status</th>
                <th className="p-4 pr-6 text-right text-[#A0A0A6] font-mono text-xs uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {staffList.map((staff) => (
                <tr key={staff.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 pl-6 text-white">{staff.firstName} {staff.lastName}</td>
                  <td className="p-4 text-[#A0A0A6] font-mono text-sm">{staff.email}</td>
                  <td className="p-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10">
                      {staff.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border ${
                      staff.isActive ? 'border-[#FF7A00]/30 text-[#FF7A00] bg-[#FF7A00]/10' : 'border-[#FF6B4A]/30 text-[#FF6B4A] bg-[#FF6B4A]/10'
                    }`}>
                      {staff.isActive ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    {user?.role === 'OWNER' && staff.email !== user.email && (
                      <button 
                        onClick={() => handleToggleStatus(staff.id, staff.isActive)}
                        disabled={updatingId === staff.id}
                        className={`p-2 rounded-lg transition-colors ${staff.isActive ? 'text-[#FF6B4A] hover:bg-[#FF6B4A]/10' : 'text-[#FF7A00] hover:bg-[#FF7A00]/10'}`}
                        title={staff.isActive ? "Deactivate Staff" : "Activate Staff"}
                      >
                        {staff.isActive ? <UserX size={18} /> : <UserCheck size={18} />}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {staffList.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#A0A0A6] font-mono">No staff members found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
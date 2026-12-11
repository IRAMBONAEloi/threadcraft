import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChevronLeft } from 'lucide-react';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    try {
      await register({ firstName, lastName, email, password });
      navigate('/'); // Redirect to drops/home page after registration
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Registration failed');
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#18181B] px-4 py-10 text-white">
      
      {/* --- BACKGROUND GRAPHICS --- */}
      <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Brush strokes (Orange) */}
        <g stroke="#FF7A00" opacity="0.35">
          <path strokeWidth="46" d="M-40 190C90 90 220 230 400 100" />
          <path strokeWidth="12" d="M-20 245C110 150 220 270 370 165" />
          <path strokeWidth="52" d="M1060 720C1180 590 1300 720 1480 560" />
          <path strokeWidth="10" d="M1080 770C1200 660 1320 760 1460 640" />
        </g>
        {/* Paint splashes (Orange) */}
        <g fill="#FF7A00" opacity="0.4">
          <path d="M1180 110q50-55 100-10t75 20q15 50-40 62t-55 58q-45 20-52-35t-48-45q-5-40 20-50z" />
          <circle cx="1375" cy="215" r="14" /><circle cx="1150" cy="220" r="8" /><circle cx="1335" cy="60" r="6" />
          <rect x="1248" y="180" width="9" height="105" rx="4.5" /><rect x="1285" y="165" width="6" height="65" rx="3" />
          <circle cx="170" cy="640" r="48" /><circle cx="235" cy="600" r="13" /><circle cx="120" cy="710" r="9" /><circle cx="245" cy="680" r="6" />
          <rect x="160" y="670" width="10" height="90" rx="5" />
        </g>
        {/* Doodles */}
        <g stroke="#fff" strokeWidth="5" opacity="0.28">
          <path d="M150 385l-8-70 38 32 28-52 24 55 40-28-14 68z" />
          <path d="M1270 350l-55 85h42l-25 80 80-110h-45l30-55z" />
          <path d="M270 520q80-40 130 20m-35-2l37 4-6-37" />
          <path d="M1030 150q20-40 35-5t30-5 30 0 28-12" />
          <path d="M360 710l30 30m0-30l-30 30M1050 450l24 24m0-24l-24 24" />
        </g>
      </svg>
      
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-[#FF7A00]/20 blur-[110px]" />

      {/* --- REGISTER CARD --- */}
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#101729]/80 p-8 shadow-2xl shadow-black/60 backdrop-blur-xl">
        
        {/* Holographic top pattern */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[repeating-linear-gradient(115deg,transparent_0_18px,rgba(255,122,0,0.22)_18px_20px,transparent_20px_31px,rgba(255,122,0,0.1)_31px_38px)] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        
        <div className="relative">
          <Link to="/" className="flex items-center justify-center gap-2 text-sm font-mono text-[#A0A0A6] hover:text-white transition-colors mb-6">
            <ChevronLeft size={16} /> Back to Shop
          </Link>

          <Link to="/" className="block text-center mb-5 text-2xl font-extrabold font-sora tracking-tighter">
            GURA<span className="text-white italic">faster</span>
          </Link>
          
          <h1 className="text-center text-3xl font-semibold tracking-tight font-sora">
            Create an Account
          </h1>
          <p className="mt-2 text-center text-[#A0A0A6] text-sm">
            Join GURAfaster to checkout faster and track your drops.
          </p>

          {error && (
            <div className="mt-6 bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded-xl text-sm border border-[#FF6B4A]/20 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="mt-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#A0A0A6]">First Name</label>
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required 
                  className="h-12 w-full rounded-md border border-white/10 bg-[#232326] px-4 text-white outline-none transition focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/30" 
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[#A0A0A6]">Last Name</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required 
                  className="h-12 w-full rounded-md border border-white/10 bg-[#232326] px-4 text-white outline-none transition focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/30" 
                />
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#A0A0A6]">Email</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                placeholder="you@example.com"
                className="h-12 w-full rounded-md border border-white/10 bg-[#232326] px-4 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/30" 
              />
            </label>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#A0A0A6]">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                  className="h-12 w-full rounded-md border border-white/10 bg-[#232326] px-4 pr-16 text-white outline-none transition focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/30" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-2 my-auto h-8 rounded-lg px-2 text-sm text-[#A0A0A6] hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              className="mt-4 h-12 w-full rounded-xl bg-[#FF7A00] font-bold text-white shadow-lg shadow-[#FF7A00]/25 transition hover:bg-[#FF7A00]/90 active:scale-[0.99]"
            >
              Register
            </button>
          </form>

          <p className="mt-8 text-center text-[#A0A0A6]">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[#FF7A00] hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* MINIMAL FOOTER */}
      <div className="absolute bottom-6 w-full text-center">
        <p className="text-[10px] font-mono text-[#6C6C74] uppercase tracking-widest">
          © {new Date().getFullYear()} GURAfaster · Kigali, Rwanda
        </p>
      </div>

    </main>
  );
}
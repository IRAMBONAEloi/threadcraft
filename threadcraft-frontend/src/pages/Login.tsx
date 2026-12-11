import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChevronLeft } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const errorType = searchParams.get('error');
  
  // 2FA state
  const [requires2FA, setRequires2FA] = useState(false);
  const [userId, setUserId] = useState('');
  const [code, setCode] = useState('');

  const { login, verifyEmailOtp } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    try {
      const result = await login(email, password);
      
      if (result.requires2FA) {
        setRequires2FA(true);
        setUserId(result.userId);
      } else if (result.user.role === 'OWNER' || result.user.role === 'STAFF') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Login failed');
    }
  }

  async function handleVerify2FA(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    try {
      const result = await verifyEmailOtp(userId, code);
      if (result.user.role === 'OWNER' || result.user.role === 'STAFF'){
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Invalid code');
    }
  }

  return (
    <main className="relative flex h-screen items-center justify-center overflow-hidden bg-[#18181B] px-4 text-white">
      
      {/* --- BACKGROUND GRAPHICS --- */}
      <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Brush strokes */}
        <g stroke="#FF7A00" opacity="0.35">
          <path strokeWidth="46" d="M-40 190C90 90 220 230 400 100" />
          <path strokeWidth="12" d="M-20 245C110 150 220 270 370 165" />
          <path strokeWidth="52" d="M1060 720C1180 590 1300 720 1480 560" />
          <path strokeWidth="10" d="M1080 770C1200 660 1320 760 1460 640" />
        </g>
        {/* Paint splashes */}
        <g fill="#FF7A00" opacity="0.4">
          <path d="M1180 110q50-55 100-10t75 20q15 50-40 62t-55 58q-45 20-52-35t-48-45q-5-40 20-50z" />
          <circle cx="1375" cy="215" r="14" /><circle cx="1150" cy="220" r="8" /><circle cx="1335" cy="60" r="6" />
          <rect x="1248" y="180" width="9" height="105" rx="4.5" /><rect x="1285" y="165" width="6" height="65" rx="3" />
          <circle cx="170" cy="640" r="48" /><circle cx="235" cy="600" r="13" /><circle cx="120" cy="710" r="9" /><circle cx="245" cy="680" r="6" />
          <rect x="160" y="670" width="10" height="90" rx="5" />
        </g>
        {/* Doodles (Crown, Bolt, Arrow, Crosses) */}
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

      {/* --- LOGIN CARD --- */}
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#101729]/80 p-8 shadow-2xl shadow-black/60 backdrop-blur-xl">
        
        {/* Holographic top pattern */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[repeating-linear-gradient(115deg,transparent_0_18px,rgba(255,122,0,0.22)_18px_20px,transparent_20px_31px,rgba(255,122,0,0.1)_31px_38px)] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        
        <div className="relative">
          
          {/* BACK TO SHOP LINK */}
          <div className="flex justify-center mb-6">
            <Link to="/" className="flex items-center gap-2 text-sm font-mono text-[#A0A0A6] hover:text-white transition-colors">
              <ChevronLeft size={16} /> Back to Drops
            </Link>
          </div>

          <Link to="/" className="block text-center mb-5 text-2xl font-extrabold font-sora tracking-tighter">
            GURA<span className="text-[#FF7A00] italic">faster</span>
          </Link>
          
          <h1 className="text-center text-3xl font-semibold tracking-tight font-sora">
            {requires2FA ? 'Verification' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-center text-[#A0A0A6] text-sm">
            {requires2FA ? 'Enter the 6-digit code sent to your email.' : 'Sign in to access your account and checkout.'}
          </p>

          {error && (
            <div className="mt-6 bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded-xl text-sm border border-[#FF6B4A]/20 text-center">
              {error}
            </div>
          )}

          {errorType === 'google_blocked' && (
            <div className="mt-6 bg-[#FF6B4A]/10 text-[#FF6B4A] p-3 rounded-xl text-sm border border-[#FF6B4A]/20 text-center">
              Owner accounts must sign in with email and password.
            </div>
          )}

          {!requires2FA ? (
            <>
              <div className="mt-8">
                <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`}
                  className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#232326] font-semibold transition hover:border-white/25">
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.5 13.7 17.8 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6C44.4 38 47 31.9 47 24.6z" />
                    <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 0 1 0-9.2l-8-6.2a24 24 0 0 0 0 21.6l8-6.2z" />
                    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.800l-7.700-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.2 0-11.500-4.2-13.500-9.9l-8 6.2C6.5 42.600 14.600 48 24 48z" />
                  </svg>
                  Continue with Google
                </a>
              </div>

              <div className="my-6 flex items-center gap-4 text-sm text-[#6C6C74]">
                <span className="h-px flex-1 bg-white/10" />
                or
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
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

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-[#A0A0A6]">
                    <input type="checkbox" className="h-4 w-4 accent-[#FF7A00]" />
                    Remember me
                  </label>
                  <Link to="/forgot-password" className="text-[#FF7A00] hover:underline">Forgot password?</Link>
                </div>

                <button 
                  type="submit" 
                  className="h-12 w-full rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#cc6200] font-bold text-[#101729] shadow-lg shadow-[#FF7A00]/25 transition hover:brightness-110 active:scale-[0.99]"
                >
                  Sign in
                </button>
              </form>

              <p className="mt-8 text-center text-[#A0A0A6]">
                Don’t have an account?{" "}
                <Link to="/register" className="font-semibold text-[#FF7A00] hover:underline">
                  Create one
                </Link>
              </p>
            </>
          ) : (
            <form onSubmit={handleVerify2FA} className="mt-8 space-y-5">
              <div>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  maxLength={6}
                  className="h-14 w-full rounded-md border border-white/10 bg-[#232326] px-4 text-white text-center text-3xl tracking-[0.5em] outline-none transition focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/30"
                />
              </div>
              <button
                type="submit"
                className="h-12 w-full rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#cc6200] font-bold text-[#101729] shadow-lg shadow-[#FF7A00]/25 transition hover:brightness-110 active:scale-[0.99]"
              >
                Verify Code
              </button>
            </form>
          )}
        </div>
      </div>

      {/* MINIMAL FOOTER */}
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
        <p className="text-[10px] font-mono text-[#6C6C74] uppercase tracking-widest">
          © {new Date().getFullYear()} GURAfaster · Kigali, Rwanda
        </p>
      </div>

    </main>
  );
}
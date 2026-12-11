import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#18181B] text-white overflow-hidden selection:bg-[#FF7A00] selection:text-black">
      
      {/* 1. HERO SECTION */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B6BFF]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="font-mono text-[#FF7A00] text-sm tracking-[0.3em] uppercase mb-6">
            Our Story
          </p>
          <h1 className="font-sora font-extrabold text-6xl md:text-8xl tracking-tighter uppercase leading-none mb-8">
            Built for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Fast Life.</span>
          </h1>
          <p className="text-[#A0A0A6] text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            GURAfaster isn't just a brand; it's a mindset. We combine premium heavyweight fabrics with aggressive, forward-thinking designs.
          </p>
        </div>
      </section>

      {/* 2. THE MANIFESTO */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000" 
              alt="Streetwear Culture" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <p className="font-mono text-xs text-[#FF7A00] uppercase tracking-widest mb-1">Est. 2024</p>
              <p className="font-sora font-bold text-xl">Kigali, Rwanda</p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="font-sora font-extrabold text-4xl uppercase tracking-tighter">
              No Restocks. <br /> No Compromises.
            </h2>
            <div className="space-y-6 text-[#A0A0A6] leading-relaxed">
              <p>
                We started in a small studio with a single screen printer and a refusal to blend in. The streetwear market was flooded with cheap, mass-produced graphics that faded after two washes.
              </p>
              <p>
                We decided to do the opposite. Every GURAfaster drop is produced in extremely limited quantities. When it's gone, it's gone forever. We use 240gsm+ heavyweight cotton, garment-dyed for a softer hand-feel and zero shrinkage.
              </p>
              <p>
                Our graphics are hand-drawn, screen-printed in two passes, and inspected individually before they leave the studio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE PILLARS */}
      <section className="py-24 border-t border-white/5 bg-black/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
              <div className="w-12 h-12 bg-[#FF7A00]/10 text-[#FF7A00] rounded-xl flex items-center justify-center mb-6">
                <span className="font-mono font-bold text-xl">01</span>
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Small Batch</h3>
              <p className="text-[#A0A0A6] text-sm leading-relaxed">
                We print in runs of 40 or less. This guarantees exclusivity and eliminates waste. You won't see everyone on the street wearing your fit.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
              <div className="w-12 h-12 bg-[#8B6BFF]/10 text-[#8B6BFF] rounded-xl flex items-center justify-center mb-6">
                <span className="font-mono font-bold text-xl">02</span>
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Premium Fabric</h3>
              <p className="text-[#A0A0A6] text-sm leading-relaxed">
                Heavyweight cotton, double-stitched hems, and custom woven labels. Every detail is engineered to survive years of wear and washing.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
              <div className="w-12 h-12 bg-[#D4FF00]/10 text-[#D4FF00] rounded-xl flex items-center justify-center mb-6">
                <span className="font-mono font-bold text-xl">03</span>
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Made in Rwanda</h3>
              <p className="text-[#A0A0A6] text-sm leading-relaxed">
                We source locally and print locally. Our supply chain is transparent, ethical, and built to support the growing creative economy in East Africa.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CONTACT US */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="font-sora font-extrabold text-3xl uppercase tracking-tighter mb-4">Get in Touch</h2>
        <p className="text-[#A0A0A6] mb-12 max-w-lg mx-auto">
          Have a question about sizing, a recent order, or a potential collaboration? Reach out to our team directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <a href="mailto:gurafaster@gmail.com" className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-[#FF7A00]/50 transition-colors group flex flex-col items-center">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF7A00]/20 transition-colors">
              <Mail size={20} className="text-[#A0A0A6] group-hover:text-[#FF7A00] transition-colors" />
            </div>
            <p className="font-mono text-xs text-[#6C6C74] uppercase tracking-widest mb-1">Email</p>
            <p className="text-white font-medium">gurafaster@gmail.rw</p>
          </a>

          {/* Phone */}
          <a href="tel:+250785234567" className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-[#FF7A00]/50 transition-colors group flex flex-col items-center">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF7A00]/20 transition-colors">
              <Phone size={20} className="text-[#A0A0A6] group-hover:text-[#FF7A00] transition-colors" />
            </div>
            <p className="font-mono text-xs text-[#6C6C74] uppercase tracking-widest mb-1">WhatsApp / Call</p>
            <p className="text-white font-medium">+250 785 036 368</p>
          </a>

                    {/* Location */}
          <a 
            href="https://maps.google.com/?q=KK+452A1+St,+Kigali,+Rwanda" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-[#FF7A00]/50 transition-colors group flex flex-col items-center"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF7A00]/20 transition-colors">
              <MapPin size={20} className="text-[#A0A0A6] group-hover:text-[#FF7A00] transition-colors" />
            </div>
            <p className="font-mono text-xs text-[#6C6C74] uppercase tracking-widest mb-1">Studio</p>
            <p className="text-white font-medium text-center">KK 452A1 St,Kicukiro, Kigali</p>
          </a>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="py-24 text-center px-6 relative overflow-hidden border-t border-white/5">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF7A00]/5 rounded-t-full blur-[100px] pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="font-sora font-extrabold text-4xl md:text-5xl uppercase tracking-tighter mb-8">
            Ready to join the movement?
          </h2>
          <Link to="/" className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#FF7A00] transition-colors inline-flex items-center gap-2 group">
            Shop The Collection 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
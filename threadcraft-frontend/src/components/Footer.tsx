import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#18181B] border-t border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Copyright */}
        <div className="text-[#6C6C74] text-xs font-mono">
          © {new Date().getFullYear()} GURAfaster. All rights reserved [IE].
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-6 text-sm font-mono text-[#A0A0A6]">
          <a href="https://www.instagram.com/gurafaster.rw?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7A00] transition-colors">
            Instagram
          </a>
          <a href="https://twitter.com/gurafaster" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7A00] transition-colors">
            Twitter
          </a>
          <a href="mailto:gurafaster@gmail.rw" className="hover:text-[#FF7A00] transition-colors">
            Email
          </a>
        </div>

      </div>
    </footer>
  );
}
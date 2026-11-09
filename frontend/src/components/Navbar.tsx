import {useState} from 'react';
import {ArrowRight, Menu, X} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';

interface NavbarProps {
  activeSection?: string;
}

export default function Navbar({activeSection}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Determine active item from prop or router pathname
  const isAboutPage = location.pathname.startsWith('/about');
  const currentActive = activeSection || (isAboutPage ? 'about' : 'home');

  const navLinks = [
    {name: 'Home', href: isAboutPage ? '/' : '#home', id: 'home', isRouterLink: isAboutPage},
    {name: 'About', href: isAboutPage ? '#about-hero' : '/about', id: 'about', isRouterLink: !isAboutPage},
    {name: 'Features', href: '#features', id: 'features', isRouterLink: false},
    {name: 'Research', href: '#architecture', id: 'architecture', isRouterLink: false},
    {name: 'Contact', href: '#contact', id: 'contact', isRouterLink: false},
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#06152F]/95 backdrop-blur-md border-b border-[#0B2B55] px-6 lg:px-12 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto h-20 flex items-center justify-between">
        
        {/* Left Section: Logo & Branding */}
        <Link to="/" className="flex items-center gap-3.5 group cursor-pointer">
          {/* Brain Neural Logo */}
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0B2B55] to-[#06152F] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] shadow-lg shadow-[#078BFF]/10 group-hover:border-[#08D9F2] transition-all">
            <svg viewBox="0 0 24 24" className="w-6 h-6 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5Z" />
              <path d="M12 4.5v15" stroke="#078BFF" />
              <path d="M16 8.5l-8 7" stroke="#08D9F2" strokeWidth="1.5" />
              <path d="M8 8.5l8 7" stroke="#08D9F2" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center">
              Neuro<span className="text-[#08D9F2]">Insight</span>
            </span>
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase -mt-0.5">
              AI for Brain Health
            </span>
          </div>
        </Link>

        {/* Right Section: Navigation Links & CTA */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = currentActive === link.id;
              const linkClasses = `transition-colors duration-200 relative py-1 ${
                isActive
                  ? 'text-[#08D9F2] font-bold'
                  : 'hover:text-[#08D9F2]'
              }`;

              if (link.isRouterLink) {
                return (
                  <Link key={link.name} to={link.href} className={linkClasses}>
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#08D9F2] rounded-full shadow-[0_0_8px_#08D9F2]" />
                    )}
                  </Link>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={linkClasses}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#08D9F2] rounded-full shadow-[0_0_8px_#08D9F2]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA Button */}
          <div className="flex items-center gap-3">
            {isAboutPage ? (
              <a
                href="#cta"
                className="inline-flex items-center gap-2 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-[#08D9F2]/20 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </a>
            ) : (
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-[#08D9F2]/20 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg"
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden py-4 border-t border-[#0B2B55] space-y-3 text-sm font-semibold animate-in fade-in duration-200">
          {navLinks.map((link) => {
            if (link.isRouterLink) {
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-200 hover:text-[#08D9F2] transition-colors"
                >
                  {link.name}
                </Link>
              );
            }
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-slate-200 hover:text-[#08D9F2] transition-colors"
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

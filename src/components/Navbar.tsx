import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Target, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Skills' },
  { id: 'resume', label: 'Profile' },
  { id: 'contact', label: 'My Goal' },
] as const;

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<'home' | 'work' | 'contact'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      if (location.pathname === '/') {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          const rect = contactEl.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.72) {
            setActiveHomeSection('contact');
            return;
          }
        }
        const workEl = document.getElementById('work');
        if (workEl) {
          const rect = workEl.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveHomeSection('work');
            return;
          }
        }
        setActiveHomeSection('home');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavClick = (id: (typeof NAV_ITEMS)[number]['id']) => {
    setMobileMenuOpen(false);

    if (id === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (id === 'work') {
      if (location.pathname === '/') {
        scrollToElement('work');
      } else {
        navigate('/work');
      }
      return;
    }

    if (id === 'resume') {
      navigate('/resume');
      return;
    }

    if (id === 'contact') {
      if (location.pathname === '/') {
        scrollToElement('contact');
      } else {
        navigate('/#contact');
      }
    }
  };

  const handleSectionJump = (sectionId: string, fallbackPath: string) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      scrollToElement(sectionId);
    } else {
      navigate(fallbackPath);
    }
  };

  const isNavActive = (id: (typeof NAV_ITEMS)[number]['id']) => {
    if (location.pathname === '/resume') return id === 'resume';
    if (location.pathname === '/work') return id === 'work';
    if (location.pathname === '/journal') return false;
    return activeHomeSection === id;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-4 sm:pt-5 px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto inline-flex items-center justify-between sm:justify-center w-full max-w-[390px] sm:w-auto sm:max-w-none rounded-full backdrop-blur-xl border px-2 py-1.5 sm:gap-2 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 border-[#D6E6FF] shadow-[0_12px_34px_rgba(8,102,245,0.18)]'
            : 'bg-white/90 border-white/95 shadow-[0_10px_28px_rgba(8,102,245,0.15)]'
        }`}
      >
        {/* Circular Dark Navy JA Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label="Go to top of portfolio"
          className="flex h-10 w-10 sm:h-[42px] sm:w-[42px] shrink-0 items-center justify-center rounded-full bg-[#031A4E] text-white font-display font-semibold text-sm tracking-wide shadow-[0_4px_12px_rgba(3,26,78,0.3)] transition-transform duration-200 hover:scale-105 hover:bg-[#0866F5] cursor-pointer"
        >
          JA
        </button>

        {/* Desktop & Tablet Nav Links (matching reference exactly) */}
        <div className="hidden sm:flex items-center gap-1 pr-2.5 pl-1">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            const isGoal = item.id === 'contact';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex items-center gap-1 text-[14px] font-medium rounded-full px-5 py-2 whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[linear-gradient(180deg,#1F7DFF_0%,#0866F5_65%,#0556D6_100%)] text-white shadow-[0_6px_18px_rgba(8,102,245,0.36),inset_0_1px_0_rgba(255,255,255,0.35)]'
                    : 'text-[#051438] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                }`}
              >
                <span>{item.label}</span>
                {isGoal && (
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      active ? 'text-white' : 'text-[#0866F5]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Brand Text + Menu Toggle */}
        <span className="sm:hidden text-sm font-display font-semibold italic text-[#071B45] tracking-tight whitespace-nowrap">
          Jaweriya Aqeel
        </span>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="flex sm:hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCEAFF] bg-[#EEF5FF] text-[#071B45] transition-colors hover:bg-[#DCEAFF] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Clean White & Blue Mobile Dropdown Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-menu"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto sm:hidden mt-3 w-full max-w-[390px] rounded-3xl border border-[#B8D4FF] bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(8,102,245,0.18)] p-3.5"
          >
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className={`w-full text-left rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                  isNavActive('home')
                    ? 'bg-[#0866F5] text-white shadow-[0_6px_16px_rgba(8,102,245,0.25)]'
                    : 'text-[#10172A] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('work')}
                className={`w-full text-left rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                  isNavActive('work')
                    ? 'bg-[#0866F5] text-white shadow-[0_6px_16px_rgba(8,102,245,0.25)]'
                    : 'text-[#10172A] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                }`}
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => handleSectionJump('journal', '/journal')}
                className="w-full text-left rounded-2xl px-4 py-3 text-sm font-medium text-[#10172A] hover:bg-[#EEF5FF] hover:text-[#0866F5] transition-colors cursor-pointer min-h-[44px]"
              >
                Activities
              </button>
              <button
                type="button"
                onClick={() => handleSectionJump('explorations', '/resume')}
                className="w-full text-left rounded-2xl px-4 py-3 text-sm font-medium text-[#10172A] hover:bg-[#EEF5FF] hover:text-[#0866F5] transition-colors cursor-pointer min-h-[44px]"
              >
                Strengths
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('resume')}
                className={`w-full text-left rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                  isNavActive('resume')
                    ? 'bg-[#0866F5] text-white shadow-[0_6px_16px_rgba(8,102,245,0.25)]'
                    : 'text-[#10172A] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                }`}
              >
                Profile
              </button>
              <div className="my-1 border-t border-[#DCEAFF]" />
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer min-h-[44px] ${
                  isNavActive('contact')
                    ? 'bg-[#0866F5] text-white shadow-[0_6px_16px_rgba(8,102,245,0.25)]'
                    : 'text-[#0866F5] bg-[#EEF5FF] border border-[#B8D4FF] hover:bg-[#DCEAFF]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Target className={`h-4 w-4 ${isNavActive('contact') ? 'text-white' : 'text-[#0866F5]'}`} />
                  <span>My Goal</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

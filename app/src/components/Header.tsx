import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  Plane,
  ChevronDown 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navItems = [
  { label: 'Home', href: 'home' },
  { label: 'Offers', href: 'offers' },
  { label: 'Services', href: 'services' },
  { label: 'Pricing', href: 'pricing' },
  { label: 'Resources', href: 'resources' },
  { label: 'About', href: 'about' },
  { label: 'Contact', href: 'contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout, setCurrentPage, currentPage, setShowOnboarding } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setCurrentPage(href);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setShowOnboarding(true);
    } else {
      setCurrentPage('signup');
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'backdrop-blur-glass bg-white/80 shadow-glass'
            : 'bg-transparent'
        }`}
        style={{
          borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleNavClick('home')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-travora-green to-travora-forest flex items-center justify-center shadow-glow">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-serif font-semibold text-travora-slate">
                Travora
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    currentPage === item.href
                      ? 'text-travora-green'
                      : 'text-travora-slate/70 hover:text-travora-slate'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {currentPage === item.href && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute inset-0 bg-travora-green/10 rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Auth Buttons or User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.button
                      className="flex items-center gap-2 p-1 pr-3 rounded-full glass-card-hover"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="w-8 h-8 rounded-full bg-travora-sage/20"
                      />
                      <span className="hidden sm:block text-sm font-medium text-travora-slate">
                        {user?.name}
                      </span>
                      <ChevronDown className="w-4 h-4 text-travora-slate/50" />
                    </motion.button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 glass-card">
                    <div className="flex items-center gap-3 p-3">
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="w-10 h-10 rounded-full bg-travora-sage/20"
                      />
                      <div>
                        <p className="font-medium text-travora-slate">{user?.name}</p>
                        <p className="text-xs text-travora-slate/60">{user?.email}</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleNavClick('profile')}>
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => handleNavClick('login')}
                    className="text-travora-slate hover:text-travora-green hover:bg-travora-green/10"
                  >
                    Log in
                  </Button>
                  <Button
                    onClick={handleGetStarted}
                    className="bg-travora-green hover:bg-travora-forest text-white shadow-glow magnetic-btn"
                  >
                    Get Started
                  </Button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden p-2 rounded-xl glass-card"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-travora-slate" />
                ) : (
                  <Menu className="w-5 h-5 text-travora-slate" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 lg:hidden"
          >
            <div className="mx-4 mt-2 p-4 glass-card rounded-2xl shadow-glass-lg">
              <nav className="flex flex-col gap-1">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    className={`px-4 py-3 text-left rounded-xl transition-colors ${
                      currentPage === item.href
                        ? 'bg-travora-green/10 text-travora-green'
                        : 'text-travora-slate hover:bg-travora-slate/5'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>
              {!isAuthenticated && (
                <div className="mt-4 pt-4 border-t border-travora-slate/10 flex flex-col gap-2">
                  <Button
                    variant="outline"
                    onClick={() => handleNavClick('login')}
                    className="w-full"
                  >
                    Log in
                  </Button>
                  <Button
                    onClick={handleGetStarted}
                    className="w-full bg-travora-green hover:bg-travora-forest text-white"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;

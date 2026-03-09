import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingAIAgent } from '@/components/FloatingAIAgent';
import { SetupInterview } from '@/components/SetupInterview';
import { HomePage } from '@/pages/HomePage';
import { OffersPage } from '@/pages/OffersPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { PricingPage } from '@/pages/PricingPage';
import { ResourcesPage } from '@/pages/ResourcesPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { LoginPage, SignupPage } from '@/pages/AuthPages';
import { DashboardPage } from '@/pages/DashboardPage';
import { WalletPage } from '@/pages/WalletPage';
import { AIAgentPage } from '@/pages/AIAgentPage';
import { DiscoverPage } from '@/pages/DiscoverPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { Toaster } from '@/components/ui/sonner';

// Main App Component
function App() {
  const { currentPage, showOnboarding, initializeAuth } = useStore();

  // Initialize Auth
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Render the appropriate page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'offers':
        return <OffersPage />;
      case 'services':
        return <ServicesPage />;
      case 'pricing':
        return <PricingPage />;
      case 'resources':
        return <ResourcesPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'login':
        return <LoginPage />;
      case 'signup':
        return <SignupPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'wallet':
        return <WalletPage />;
      case 'ai-agent':
        return <AIAgentPage />;
      case 'discover':
        return <DiscoverPage />;
      case 'history':
        return <HistoryPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  const isAuthPage = currentPage === 'login' || currentPage === 'signup';
  const isStandalonePage =
    isAuthPage ||
    ['dashboard', 'wallet', 'ai-agent', 'discover', 'history', 'profile'].includes(currentPage);

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {isStandalonePage ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderPage()}
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Header />
            <main>{renderPage()}</main>
            <Footer />
            <FloatingAIAgent />
            {showOnboarding && <SetupInterview />}
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster />
    </div>
  );
}

export default App;

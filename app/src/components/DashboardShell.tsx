import { ReactNode } from 'react';
import { Bell, Bot, Clock, Compass, Home, Search, User, Wallet } from 'lucide-react';
import { useStore } from '@/store/useStore';

interface DashboardShellProps {
  title: string;
  subtitle: string;
  activePage: string;
  searchPlaceholder?: string;
  children: ReactNode;
  onFloatingAction?: () => void;
  floatingLabel?: string;
}

const navItems = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'ai-agent', label: 'AI Agent', icon: Bot },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'history', label: 'History', icon: Clock },
];

export function DashboardShell({
  title,
  subtitle,
  activePage,
  searchPlaceholder = 'Search...',
  children,
  onFloatingAction,
  floatingLabel = 'Open AI assistant',
}: DashboardShellProps) {
  const { user, setCurrentPage } = useStore();

  return (
    <div className="dashboard-shell">
      <div className="app-container">
        <aside className="sidebar">
          <div className="sidebar-logo">T</div>
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => setCurrentPage(item.id)}
                  aria-label={item.label}
                >
                  <Icon size={22} />
                </button>
              );
            })}
          </nav>
          <div className="sidebar-bottom">
            <button
              className={`sidebar-item ${activePage === 'profile' ? 'active' : ''}`}
              onClick={() => setCurrentPage('profile')}
              aria-label="Profile"
            >
              <User size={22} />
            </button>
          </div>
        </aside>

        <main className="main-content">
          <header className="header animate-fade-in">
            <div className="header-title">
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            <div className="header-actions">
              <div className="search-box">
                <Search size={18} />
                <input type="text" placeholder={searchPlaceholder} />
              </div>
              <button className="notification-btn" aria-label="Notifications">
                <Bell size={18} />
                <span className="notification-badge">2</span>
              </button>
              <div className="user-avatar">{user?.name?.[0] ?? 'A'}</div>
            </div>
          </header>

          {children}
        </main>
      </div>

      <button
        className="ai-floating-btn"
        onClick={onFloatingAction ?? (() => setCurrentPage('ai-agent'))}
        aria-label={floatingLabel}
      >
        <Bot size={26} />
      </button>
    </div>
  );
}

export default DashboardShell;

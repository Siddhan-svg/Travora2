import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { useStore } from '@/store/useStore';
import './DashboardPage.css';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
}

export function DashboardPage() {
  const { setCurrentPage } = useStore();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text:
        "Hi Alex! I'm your Travora assistant. I can help you track expenses, find stays, or plan activities.",
    },
  ]);

  const stats = useMemo(
    () => [
      { title: 'Remaining Budget', value: '$4,755', subtitle: 'of $5,000 total' },
      { title: 'Spent Today', value: '$245', subtitle: '82% of daily budget' },
      { title: 'Next Event', value: 'Beach Tour', subtitle: 'Today at 2:00 PM' },
    ],
    [],
  );

  const discoverItems = useMemo(
    () => [
      {
        name: 'Seaside Villa',
        location: 'Bali, Indonesia',
        price: '$180/night',
        image: '/dashboard/bali-villa.jpg',
      },
      {
        name: 'Mountain Lodge',
        location: 'Swiss Alps',
        price: '$220/night',
        image: '/dashboard/swiss-lodge.jpg',
      },
    ],
    [],
  );

  const transactions = useMemo(
    () => [
      { label: 'Hotel Deposit', meta: 'Feb 09 · Lisbon', amount: '-$280', icon: '🏨' },
      { label: 'Dinner', meta: 'Feb 09 · Bairro Alto', amount: '-$64', icon: '🍴' },
      { label: 'Metro Pass', meta: 'Feb 08 · Lisbon', amount: '-$32', icon: '🚌' },
    ],
    [],
  );

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `bot-${Date.now()}`,
        role: 'bot',
        text: "You're on track! Would you like me to suggest nearby experiences or adjust your budget?",
      },
    ]);
    setInputValue('');
  };

  return (
    <DashboardShell
      title="Dashboard"
      subtitle="Overview of your trip"
      activePage="dashboard"
      onFloatingAction={() => setIsChatOpen((open) => !open)}
      floatingLabel="Toggle AI chat"
    >
      <div className="greeting-section animate-slide-up ml-4">
        <h1 className="text-3xl font-bold">Hi there, Alex! 👋</h1>
        <p className="mt-2">
          <span className="italic">Ready to explore Lisbon?</span> Let's track your journey.
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="glass-card animate-scale-in"
            style={{ animationDelay: `${0.1 + index * 0.1}s` }}
          >
            <div className="card-title">{stat.title}</div>
            <div className="card-value">{stat.value}</div>
            <div className="card-subtitle">{stat.subtitle}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="glass-card animate-scale-in" style={{ animationDelay: '0.4s' }}>
          <div className="card-header">
            <div>
              <h3>Budget Pulse</h3>
              <p>Daily spending vs target</p>
            </div>
            <span className="card-badge">Avg $265</span>
          </div>
          <div className="chart-bars">
            {[120, 190, 150, 280, 200, 160, 245].map((value, index) => (
              <span key={index} className="chart-bar" style={{ height: `${value / 3}px` }} />
            ))}
          </div>
        </div>

        <div className="glass-card animate-scale-in" style={{ animationDelay: '0.5s' }}>
          <div className="card-header">
            <div>
              <h3>Spending Map</h3>
              <p>By category</p>
            </div>
          </div>
          <div className="spending-row">
            {[
              { label: 'Food', icon: '🍴', gradient: 'spending-food' },
              { label: 'Stay', icon: '🏨', gradient: 'spending-stay' },
              { label: 'Trans', icon: '🚌', gradient: 'spending-trans' },
              { label: 'Shop', icon: '🛍️', gradient: 'spending-shop' },
              { label: 'Fun', icon: '🎯', gradient: 'spending-fun' },
            ].map((item) => (
              <div key={item.label} className="spending-category">
                <div className={`spending-icon ${item.gradient}`}>{item.icon}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card animate-scale-in" style={{ animationDelay: '0.6s' }}>
          <div className="card-header">
            <div>
              <h3>Discover</h3>
              <p>Curated for your budget</p>
            </div>
          </div>
          <div className="discover-list">
            {discoverItems.map((item) => (
              <div key={item.name} className="discover-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.location}</p>
                  <span className="discover-price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setCurrentPage('discover')}>
            Explore all
          </button>
        </div>
      </div>

      <div className="glass-card animate-scale-in recent-transactions" style={{ animationDelay: '0.7s' }}>
        <div className="card-header">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest activity</p>
          </div>
          <button className="btn btn-outline" onClick={() => setCurrentPage('history')}>
            View all
          </button>
        </div>
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div key={transaction.label} className="transaction-item">
              <div className="transaction-info">
                <div className="transaction-icon">{transaction.icon}</div>
                <div className="transaction-details">
                  <h4>{transaction.label}</h4>
                  <p>{transaction.meta}</p>
                </div>
              </div>
              <span className="transaction-amount">{transaction.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`ai-chat-panel ${isChatOpen ? 'active' : ''}`}>
        <div className="ai-chat-header">
          <div className="ai-avatar">✦</div>
          <div>
            <h4>Travora AI</h4>
            <span className="ai-status">Online</span>
          </div>
          <button className="btn btn-ghost" onClick={() => setIsChatOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="ai-chat-messages">
          {messages.map((message) => (
            <div key={message.id} className={`ai-message ${message.role}`}>
              {message.text}
            </div>
          ))}
        </div>
        <div className="ai-chat-input">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSendMessage();
            }}
          />
          <button className="btn btn-primary" onClick={handleSendMessage}>
            Send
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}

export default DashboardPage;

import { useMemo, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import './DashboardPage.css';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  time?: string;
}

export function AIAgentPage() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'bot',
      text: "Hi Alex! I'm your Travora assistant. Ask me to track expenses, find stays, or plan activities.",
      time: '09:12',
    },
    {
      id: 'm2',
      role: 'user',
      text: 'Find a beachfront stay under $180.',
      time: '09:13',
    },
    {
      id: 'm3',
      role: 'bot',
      text: 'Here are three options within budget. Want me to hold one?',
      time: '09:14',
    },
  ]);

  const quickActions = useMemo(
    () => [
      { title: 'Plan itinerary', subtitle: '3-day Lisbon', icon: '🧭', tone: 'ai-action-green' },
      { title: 'Check budget', subtitle: 'Remaining balance', icon: '💰', tone: 'ai-action-blue' },
      { title: 'Find stays', subtitle: 'Boutique hotels', icon: '🏨', tone: 'ai-action-purple' },
    ],
    [],
  );

  const prompts = ['Adjust my budget', 'Find local tips', 'Book a tour', 'Rebook a flight'];

  const capabilities = useMemo(
    () => [
      { title: 'Smart Budgeting', subtitle: 'Track expenses in real time', icon: '📊', tone: 'ai-action-green' },
      { title: 'Stay Discovery', subtitle: 'Curated stays for your style', icon: '🏝️', tone: 'ai-action-blue' },
      { title: 'Trip Planning', subtitle: 'Build itineraries instantly', icon: '🗺️', tone: 'ai-action-purple' },
      { title: 'Live Support', subtitle: '24/7 agent assistance', icon: '🫶', tone: 'ai-action-orange' },
    ],
    [],
  );

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `bot-${Date.now()}`,
        role: 'bot',
        text: 'I can handle that! Want me to update your plan or keep browsing options?',
      },
    ]);
    setInputValue('');
  };

  return (
    <DashboardShell
      title="AI Agent"
      subtitle="Your personal travel co-pilot"
      activePage="ai-agent"
    >
      <div className="ai-hero animate-slide-up">
        <div className="ai-hero-content">
          <div className="ai-hero-avatar">✦</div>
          <div className="ai-hero-text">
            <h2>Travora AI Assistant</h2>
            <p>Ask in plain English. Get instant travel support.</p>
            <span className="ai-status-badge">Online</span>
          </div>
        </div>
      </div>

      <div className="quick-actions-grid">
        {quickActions.map((action) => (
          <div key={action.title} className="quick-action-card">
            <div className={`quick-action-icon ${action.tone}`}>{action.icon}</div>
            <h4>{action.title}</h4>
            <p>{action.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="chat-section">
        <div className="chat-header">
          <div className="chat-header-avatar">🤖</div>
          <div>
            <h4>Live Chat</h4>
            <p className="chat-subtitle">Ask anything about your trip</p>
          </div>
        </div>
        <div className="chat-messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              {message.text}
              {message.time && <div className="message-time">{message.time}</div>}
            </div>
          ))}
        </div>
        <div className="chat-input-area">
          <input
            className="chat-input"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSend();
            }}
          />
          <button className="send-btn" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>

      <div className="suggested-prompts">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            className="suggested-prompt"
            onClick={() => setInputValue(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="capabilities-grid">
        {capabilities.map((capability) => (
          <div key={capability.title} className="capability-card">
            <div className={`capability-icon ${capability.tone}`}>{capability.icon}</div>
            <div className="capability-text">
              <h4>{capability.title}</h4>
              <p>{capability.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}

export default AIAgentPage;

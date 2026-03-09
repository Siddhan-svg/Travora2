import { useMemo, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import './DashboardPage.css';

interface Transaction {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  amount: string;
  icon: string;
}

const filters = ['all', 'food', 'hotel', 'transport', 'shopping', 'activities'] as const;

export function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('all');

  const transactions = useMemo<Transaction[]>(
    () => [
      {
        id: 't1',
        category: 'hotel',
        title: 'Hotel Deposit',
        subtitle: 'Feb 09, 2024 · Lisbon',
        amount: '-$280',
        icon: '🏨',
      },
      {
        id: 't2',
        category: 'food',
        title: 'Dinner at Ramiro',
        subtitle: 'Feb 09, 2024 · Bairro Alto',
        amount: '-$64',
        icon: '🍴',
      },
      {
        id: 't3',
        category: 'transport',
        title: 'Metro Pass',
        subtitle: 'Feb 08, 2024 · Lisbon',
        amount: '-$32',
        icon: '🚌',
      },
      {
        id: 't4',
        category: 'food',
        title: 'Lunch at Time Out',
        subtitle: 'Feb 08, 2024 · Mercado',
        amount: '-$45',
        icon: '🍴',
      },
      {
        id: 't5',
        category: 'activities',
        title: 'Sintra Day Trip',
        subtitle: 'Feb 07, 2024 · Sintra',
        amount: '-$60',
        icon: '🎯',
      },
    ],
    [],
  );

  const filtered = transactions.filter((transaction) =>
    activeFilter === 'all' ? true : transaction.category === activeFilter,
  );

  return (
    <DashboardShell
      title="History"
      subtitle="All your transactions"
      activePage="history"
      searchPlaceholder="Search transactions..."
    >
      <div className="history-header animate-slide-up">
        <h2>Transaction History 📊</h2>
        <p>Track and manage all your travel expenses</p>
      </div>

      <div className="summary-card animate-scale-in" style={{ animationDelay: '0.1s' }}>
        <div className="summary-item">
          <h4>$1,240</h4>
          <p>Total Spent</p>
        </div>
        <div className="summary-item">
          <h4>24</h4>
          <p>Transactions</p>
        </div>
        <div className="summary-item">
          <h4>$52</h4>
          <p>Average</p>
        </div>
        <div className="summary-item">
          <h4>5</h4>
          <p>Categories</p>
        </div>
      </div>

      <div className="filter-tabs animate-scale-in" style={{ animationDelay: '0.2s' }}>
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <div className="transaction-list animate-scale-in" style={{ animationDelay: '0.3s' }}>
        {filtered.map((transaction) => (
          <div key={transaction.id} className="transaction-item">
            <div className="transaction-info">
              <div className={`transaction-icon ${transaction.category}`}>{transaction.icon}</div>
              <div className="transaction-details">
                <h4>{transaction.title}</h4>
                <p>{transaction.subtitle}</p>
              </div>
            </div>
            <div className="transaction-actions">
              <span className="transaction-amount negative">{transaction.amount}</span>
              <button className="delete-btn" aria-label="Delete">
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}

export default HistoryPage;

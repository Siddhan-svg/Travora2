import { useMemo, useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useStore } from '@/store/useStore';
import './DashboardPage.css';

interface ExpenseForm {
  amount: string;
  category: string;
  note: string;
  date: string;
}

export function WalletPage() {
  const { setCurrentPage } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ExpenseForm>({
    amount: '',
    category: '',
    note: '',
    date: new Date().toISOString().slice(0, 10),
  });

  const transactions = useMemo(
    () => [
      { label: 'Hotel Deposit', meta: 'Feb 09 · Lisbon', amount: '-$280', icon: '🏨' },
      { label: 'Dinner', meta: 'Feb 09 · Bairro Alto', amount: '-$64', icon: '🍴' },
      { label: 'Metro Pass', meta: 'Feb 08 · Lisbon', amount: '-$32', icon: '🚌' },
      { label: 'Lunch', meta: 'Feb 08 · Alfama', amount: '-$45', icon: '🍴' },
    ],
    [],
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsModalOpen(false);
    setForm({ amount: '', category: '', note: '', date: new Date().toISOString().slice(0, 10) });
  };

  return (
    <DashboardShell
      title="Wallet"
      subtitle="Manage your travel budget"
      activePage="wallet"
    >
      <div className="wallet-grid">
        <div className="gradient-card animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <div className="card-chip" />
          <div className="card-number">**** 4839</div>
          <div className="card-balance">$3,240.50</div>
          <div className="card-label">Current Balance</div>
          <div className="card-footer">
            <span className="card-brand">TRAVORA WALLET</span>
            <span className="card-expiry">02/26</span>
          </div>
        </div>

        <div className="wallet-stats">
          <div className="glass-card animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="card-title">Remaining Budget</div>
            <div className="card-value">$1,760</div>
            <div className="card-subtitle">of $5,000 total</div>
          </div>
          <div className="glass-card animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="card-title">This Week</div>
            <div className="card-value">$420</div>
            <div className="card-subtitle">+12% vs last week</div>
          </div>
        </div>
      </div>

      <div className="wallet-actions animate-scale-in" style={{ animationDelay: '0.4s' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setIsModalOpen(true)}>
          Add Expense
        </button>
        <button className="btn btn-outline btn-lg" onClick={() => setCurrentPage('history')}>
          View History
        </button>
      </div>

      <div className="glass-card animate-scale-in" style={{ animationDelay: '0.5s' }}>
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

      {isModalOpen && (
        <div className="modal-overlay active" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">Add Expense</h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  className="form-input"
                  value={form.amount}
                  onChange={(event) => setForm({ ...form, amount: event.target.value })}
                  placeholder="0.00"
                  step="0.01"
                  min="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input form-select"
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Food">Food</option>
                  <option value="Hotel">Hotel</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Activities">Activities</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Note</label>
                <input
                  type="text"
                  className="form-input"
                  value={form.note}
                  onChange={(event) => setForm({ ...form, note: event.target.value })}
                  placeholder="What was this for?"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full">
                Save Expense
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

export default WalletPage;

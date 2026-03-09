import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Bot, Compass, Home, User, Wallet, Clock } from 'lucide-react';

const previewStats = [
  { title: 'Global Budget', value: '$4,755', subtitle: '$5,000 total' },
  { title: 'Spent Today', value: '$245', subtitle: '82% of daily budget' },
  { title: 'Upcoming Event', value: 'Beach Tour', subtitle: '2:00 PM' },
];

const stays = [
  {
    name: 'Seaside Villa',
    location: 'Bali, Indonesia',
    price: '$180/night',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop',
  },
  {
    name: 'Mountain Lodge',
    location: 'Swiss Alps',
    price: '$220/night',
    image:
      'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=600&h=400&fit=crop',
  },
];

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState('home');
  const previewCardClass =
    'rounded-2xl bg-white/80 border border-white/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-travora-green/30';

  const tabs = [
    { id: 'home', label: 'Home', icon: Home, subtitle: 'Dashboard overview' },
    { id: 'wallet', label: 'Wallet', icon: Wallet, subtitle: 'Budget and expenses' },
    { id: 'ai', label: 'AI Agent', icon: Bot, subtitle: 'Travel assistant' },
    { id: 'discover', label: 'Discover', icon: Compass, subtitle: 'Trips and stays' },
    { id: 'history', label: 'History', icon: Clock, subtitle: 'Recent activity' },
    { id: 'profile', label: 'Profile', icon: User, subtitle: 'Account settings' },
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-travora-green/10 text-travora-green text-sm font-medium">
            Dashboard Preview
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mt-6">
            A Travel Command Center
          </h2>
          <p className="text-lg text-travora-slate/70 max-w-2xl mx-auto mt-4">
            Track budgets, trips, and AI suggestions in one calm, focused workspace.
          </p>
        </motion.div>

        <div className="relative mt-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-6 lg:p-10"
          >
            <div className="grid lg:grid-cols-[80px_1fr] gap-6">
              <aside className="hidden lg:flex flex-col items-center gap-6 rounded-2xl bg-travora-slate text-white py-6">
                <div className="h-10 w-10 rounded-xl bg-travora-green flex items-center justify-center font-semibold">
                  T
                </div>
                <nav className="flex flex-col items-center gap-4 text-white/70">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-white/20 text-white shadow-md'
                            : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </button>
                    );
                  })}
                </nav>
                <span className="h-3 w-3 rounded-full bg-travora-green" />
              </aside>

              <div>
                <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-travora-slate">
                      {tabs.find((tab) => tab.id === activeTab)?.label}
                    </h3>
                    <p className="text-sm text-travora-slate/60">
                      {tabs.find((tab) => tab.id === activeTab)?.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="glass-input w-40 sm:w-56 text-sm"
                    />
                    <div className="relative">
                      <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-travora-green text-white text-xs flex items-center justify-center">
                        2
                      </span>
                      <div className="h-10 w-10 rounded-full bg-travora-green/20 text-travora-green flex items-center justify-center font-semibold">
                        A
                      </div>
                    </div>
                  </div>
                </header>

                <div className="mt-4 flex flex-wrap gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-travora-green text-white shadow-sm'
                          : 'bg-travora-slate/5 text-travora-slate/70 hover:bg-travora-slate/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'home' && (
                    <motion.div
                      key="home"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6"
                    >
                      <div className="grid sm:grid-cols-3 gap-4">
                        {previewStats.map((stat) => (
                          <div key={stat.title} className={previewCardClass}>
                            <h4 className="text-xs text-travora-slate/60 uppercase tracking-wide">
                              {stat.title}
                            </h4>
                            <p className="text-lg font-semibold text-travora-slate mt-2">
                              {stat.value}
                            </p>
                            <span className="text-xs text-travora-slate/50">{stat.subtitle}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 grid lg:grid-cols-3 gap-4">
                        <div className={`${previewCardClass} lg:col-span-2`}>
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-travora-slate">
                                Budget Pulse
                              </h4>
                              <p className="text-xs text-travora-slate/60">
                                Daily spending vs target
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-travora-slate/50">Average</p>
                              <strong className="text-sm text-travora-slate">$265</strong>
                            </div>
                          </div>
                          <div className="mt-4 flex items-end gap-2 h-24">
                            {[30, 55, 62, 50, 70, 40, 60].map((height, index) => (
                              <span
                                key={index}
                                style={{ height: `${height}%` }}
                                className="flex-1 rounded-full bg-travora-green/30"
                              />
                            ))}
                          </div>
                        </div>

                        <div className={previewCardClass}>
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-travora-slate">
                                Spending Map
                              </h4>
                              <p className="text-xs text-travora-slate/60">By category</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-travora-slate/50">Total</p>
                              <strong className="text-sm text-travora-slate">$920</strong>
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-5 items-end gap-2 text-[10px] text-travora-slate/50">
                            {['FOO', 'TRA', 'SHO', 'ACT', 'ACC'].map((label, index) => (
                              <div key={label} className="flex flex-col items-center gap-2">
                                <span
                                  style={{ height: `${[70, 45, 55, 35, 60][index]}%` }}
                                  className="w-full rounded-full bg-travora-green/30"
                                />
                                {label}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={`${previewCardClass} lg:col-span-3`}>
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-travora-slate">Discover</h4>
                              <p className="text-xs text-travora-slate/60">
                                Curated stays for your budget
                              </p>
                            </div>
                            <button className="text-xs text-travora-green font-semibold">
                              Explore all
                            </button>
                          </div>
                          <div className="mt-4 grid sm:grid-cols-2 gap-4">
                            {stays.map((stay) => (
                              <div
                                key={stay.name}
                                className="flex items-center gap-4 rounded-xl p-2 transition-all duration-300 hover:bg-white/70"
                              >
                                <img
                                  src={stay.image}
                                  alt={stay.name}
                                  className="h-16 w-20 rounded-xl object-cover"
                                />
                                <div>
                                  <h5 className="text-sm font-semibold text-travora-slate">
                                    {stay.name}
                                  </h5>
                                  <p className="text-xs text-travora-slate/50">{stay.location}</p>
                                  <p className="text-xs text-travora-green font-semibold">
                                    {stay.price}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'wallet' && (
                    <motion.div
                      key="wallet"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6"
                    >
                      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-4">
                        <div className={`${previewCardClass} bg-gradient-to-br from-travora-green/90 to-travora-forest/90 text-white border-0`}>
                          <div className="text-xs uppercase tracking-wide text-white/70">Travora Wallet</div>
                          <div className="mt-4 text-2xl font-semibold">$3,240.50</div>
                          <div className="mt-1 text-xs text-white/70">Current Balance</div>
                          <div className="mt-6 flex items-center justify-between text-xs text-white/70">
                            <span>**** 4839</span>
                            <span>02/26</span>
                          </div>
                        </div>
                        <div className="grid gap-4">
                          <div className={previewCardClass}>
                            <p className="text-xs text-travora-slate/60">Remaining Budget</p>
                            <p className="mt-2 text-lg font-semibold text-travora-slate">$1,760</p>
                            <p className="text-xs text-travora-slate/50">of $5,000 total</p>
                          </div>
                          <div className={previewCardClass}>
                            <p className="text-xs text-travora-slate/60">This Week</p>
                            <p className="mt-2 text-lg font-semibold text-travora-slate">$420</p>
                            <p className="text-xs text-travora-slate/50">+12% vs last week</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 grid sm:grid-cols-2 gap-4">
                        {['Hotel Deposit', 'Dinner', 'Metro Pass', 'Lunch'].map((item) => (
                          <div key={item} className={previewCardClass}>
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-semibold text-travora-slate">{item}</p>
                              <span className="text-xs text-travora-slate/50">-$64</span>
                            </div>
                            <p className="text-xs text-travora-slate/50 mt-2">Feb 09 · Lisbon</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'ai' && (
                    <motion.div
                      key="ai"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-4"
                    >
                      <div className={previewCardClass}>
                        <h4 className="text-sm font-semibold text-travora-slate">Live Chat</h4>
                        <p className="text-xs text-travora-slate/50">Ask the agent anything</p>
                        <div className="mt-4 space-y-3 text-xs text-travora-slate/70">
                          <div className="rounded-xl bg-white/70 p-3">Plan a 3-day Lisbon trip.</div>
                          <div className="rounded-xl bg-travora-green/10 p-3 text-travora-slate">
                            Looking for budget stays under $180.
                          </div>
                          <div className="rounded-xl bg-white/80 p-3">
                            I found 3 stays near the waterfront.
                          </div>
                        </div>
                      </div>
                      <div className="grid gap-4">
                        {['Plan itinerary', 'Check budget', 'Find stays'].map((label) => (
                          <div key={label} className={previewCardClass}>
                            <p className="text-sm font-semibold text-travora-slate">{label}</p>
                            <p className="text-xs text-travora-slate/50 mt-2">Tap to run</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'discover' && (
                    <motion.div
                      key="discover"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6 grid sm:grid-cols-2 gap-4"
                    >
                      {stays.map((stay) => (
                        <div key={stay.name} className={previewCardClass}>
                          <img
                            src={stay.image}
                            alt={stay.name}
                            className="h-28 w-full rounded-xl object-cover"
                          />
                          <div className="mt-3">
                            <h5 className="text-sm font-semibold text-travora-slate">{stay.name}</h5>
                            <p className="text-xs text-travora-slate/50">{stay.location}</p>
                            <p className="text-xs text-travora-green font-semibold mt-1">
                              {stay.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'history' && (
                    <motion.div
                      key="history"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6"
                    >
                      <div className="grid sm:grid-cols-3 gap-4">
                        {['$1,240 spent', '24 transactions', '$52 average'].map((item) => (
                          <div key={item} className={previewCardClass}>
                            <p className="text-sm font-semibold text-travora-slate">{item}</p>
                            <p className="text-xs text-travora-slate/50 mt-2">Last 30 days</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 grid sm:grid-cols-2 gap-4">
                        {['Hotel Deposit', 'Dinner', 'Metro Pass', 'Lunch'].map((item) => (
                          <div key={item} className={previewCardClass}>
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-semibold text-travora-slate">{item}</p>
                              <span className="text-xs text-travora-slate/50">-$64</span>
                            </div>
                            <p className="text-xs text-travora-slate/50 mt-2">Feb 09 · Lisbon</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'profile' && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6 grid sm:grid-cols-2 gap-4"
                    >
                      <div className={previewCardClass}>
                        <p className="text-sm font-semibold text-travora-slate">Alex Morgan</p>
                        <p className="text-xs text-travora-slate/50 mt-2">alex@travora.com</p>
                        <p className="text-xs text-travora-green font-semibold mt-3">
                          Premium Member
                        </p>
                      </div>
                      <div className={previewCardClass}>
                        <p className="text-sm font-semibold text-travora-slate">Preferences</p>
                        <div className="mt-3 space-y-2 text-xs text-travora-slate/60">
                          <p>Currency: USD</p>
                          <p>Time Zone: UTC-08</p>
                          <p>Trip Style: Comfort</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {activeTab === 'ai' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 lg:mt-0 lg:absolute lg:right-8 lg:top-12 lg:w-[280px]"
              >
                <div className="glass-card rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-travora-green" />
                      <div>
                        <h4 className="text-sm font-semibold text-travora-slate">Travora AI</h4>
                        <p className="text-xs text-travora-slate/50">Online</p>
                      </div>
                    </div>
                    <span className="text-xs text-travora-slate/40">X</span>
                  </div>
                  <div className="mt-4 space-y-3 text-xs text-travora-slate/70">
                    <div className="rounded-xl bg-white/70 p-3">
                      Hi! Want me to update your budget or find stays?
                    </div>
                    <div className="rounded-xl bg-travora-green/10 p-3 text-travora-slate">
                      Find a beachfront stay under $180.
                    </div>
                    <div className="rounded-xl bg-white/80 p-3">
                      <div className="text-sm font-semibold text-travora-slate">Beachfront Stay</div>
                      <p className="text-xs text-travora-slate/50">2 min walk · $165/night</p>
                      <div className="mt-3 flex gap-2">
                        <button className="flex-1 rounded-lg border border-travora-green/30 py-1 text-xs transition-colors hover:bg-travora-green/10">
                          View
                        </button>
                        <button className="flex-1 rounded-lg bg-travora-green py-1 text-xs text-white transition-colors hover:bg-travora-forest">
                          Book
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Ask the AI..."
                      className="glass-input w-full text-xs"
                    />
                    <button className="h-9 w-9 rounded-xl bg-travora-green text-white text-xs transition-colors hover:bg-travora-forest">
                      Send
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default DashboardPreviewSection;

import { motion } from 'framer-motion';
import { ChartBar, Hotel, PlusCircle, Route, Send } from 'lucide-react';

const featureTags = [
  { label: 'Find hotels', icon: Hotel },
  { label: 'Add expense', icon: PlusCircle },
  { label: 'Budget status', icon: ChartBar },
  { label: 'Plan trip', icon: Route },
];

export function AIChatSection() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-travora-green/10 text-travora-green text-sm font-medium">
              Travora AI
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mt-6">
              Your Personal Travel Assistant
            </h2>
            <p className="text-lg text-travora-slate/70 mt-4">
              Chat with our AI agent to plan trips, manage your budget, find stays, and handle
              changes in plain English.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {featureTags.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-2 rounded-full bg-travora-slate/5 px-4 py-2 text-sm text-travora-slate"
                >
                  <tag.icon className="h-4 w-4 text-travora-green" />
                  {tag.label}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-3xl p-6 lg:p-8 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-travora-green/20 text-travora-green flex items-center justify-center font-semibold">
                  AI
                </div>
                <div>
                  <h4 className="text-base font-semibold text-travora-slate">Travora AI</h4>
                  <p className="text-xs text-travora-slate/50">Online</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="rounded-2xl bg-white/80 p-4 text-travora-slate/80">
                  Hi! I can help you plan trips, manage your budget, find stays, and more. What
                  would you like to do?
                </div>
                <div className="rounded-2xl bg-travora-green/10 p-4 text-travora-slate">
                  I want to change my hotel to something closer to the beach.
                  <div className="mt-2 text-xs text-travora-slate/50">16:45</div>
                </div>
                <div className="rounded-2xl bg-white/80 p-4 text-travora-slate/80">
                  Sure. I found 3 beachfront options within your budget. Want me to hold one?
                  <div className="mt-3 rounded-xl bg-travora-slate/5 p-3">
                    <div className="text-sm font-semibold text-travora-slate">Beachfront Stay</div>
                    <div className="text-xs text-travora-slate/50">2 min walk · $165/night</div>
                    <div className="mt-3 flex gap-2">
                      <button className="flex-1 rounded-lg border border-travora-green/30 py-2 text-xs">
                        View
                      </button>
                      <button className="flex-1 rounded-lg bg-travora-green py-2 text-xs text-white">
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {featureTags.slice(0, 3).map((tag) => (
                  <button
                    key={tag.label}
                    className="inline-flex items-center gap-2 rounded-full border border-travora-slate/10 bg-white/70 px-3 py-2 text-xs text-travora-slate"
                  >
                    <tag.icon className="h-3.5 w-3.5 text-travora-green" />
                    {tag.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <input
                  type="text"
                  className="glass-input flex-1 text-sm"
                  placeholder="Type a message..."
                />
                <button className="h-11 w-11 rounded-2xl bg-travora-green text-white flex items-center justify-center">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AIChatSection;

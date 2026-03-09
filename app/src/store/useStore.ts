import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// Travel Preferences from Onboarding
export interface TravelPreferences {
  destination: string;
  duration: string;
  budget: string;
  travelers: number;
  interests: string[];
}

// Budget Types
export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Budget {
  total: number;
  spent: number;
  remaining: number;
  expenses: Expense[];
}

// Offer Types
export interface Offer {
  id: string;
  title: string;
  location: string;
  image: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  tags: string[];
  validUntil: string;
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

// Chat Message Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// Global State Interface
interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  initializeAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;

  // Onboarding
  preferences: TravelPreferences;
  setPreferences: (prefs: Partial<TravelPreferences>) => void;
  resetPreferences: () => void;
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  savePreferences: () => Promise<void>;

  // Budget
  budget: Budget;
  fetchBudget: () => Promise<void>;
  addExpense: (expense: Omit<Expense, 'id' | 'date'>) => Promise<void>;
  removeExpense: (id: string) => Promise<void>;
  updateBudget: (total: number) => Promise<void>;

  // Chat
  chatMessages: ChatMessage[];
  fetchChatHistory: () => Promise<void>;
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => Promise<void>;
  clearChat: () => Promise<void>;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;

  // Navigation
  currentPage: string;
  setCurrentPage: (page: string) => void;

  // UI State
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const initialPreferences: TravelPreferences = {
  destination: '',
  duration: '',
  budget: '',
  travelers: 1,
  interests: [],
};

const initialBudget: Budget = {
  total: 5000,
  spent: 0,
  remaining: 5000,
  expenses: [],
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),

      initializeAuth: async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

          set({
            user: {
              id: session.user.id,
              name: profile?.name || session.user.email?.split('@')[0] || 'User',
              email: session.user.email || '',
              avatar: profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.id}`,
            },
            isAuthenticated: true,
          });

          // Fetch user data
          get().fetchBudget();
          get().fetchChatHistory();
        }
      },

      login: async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        if (data.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          set({
            user: {
              id: data.user.id,
              name: profile?.name || data.user.email?.split('@')[0] || 'User',
              email: data.user.email || '',
              avatar: profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.user.id}`,
            },
            isAuthenticated: true,
          });

          get().fetchBudget();
          get().fetchChatHistory();
          return true;
        }
        return false;
      },

      signup: async (name, email, password) => {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name },
          },
        });
        if (error) throw error;

        if (data.user) {
          set({
            user: {
              id: data.user.id,
              name,
              email,
              avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
            },
            isAuthenticated: true,
          });
          return true;
        }
        return false;
      },

      logout: async () => {
        await supabase.auth.signOut();
        set({ user: null, isAuthenticated: false, chatMessages: [], budget: initialBudget, preferences: initialPreferences });
      },

      // Onboarding
      preferences: initialPreferences,
      setPreferences: (prefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...prefs },
        })),
      resetPreferences: () => set({ preferences: initialPreferences }),
      onboardingStep: 0,
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      showOnboarding: false,
      setShowOnboarding: (show) => set({ showOnboarding: show }),

      savePreferences: async () => {
        const { user, preferences } = get();
        if (!user) return;

        await supabase.from('travel_preferences').upsert({
          user_id: user.id,
          destination: preferences.destination,
          duration: preferences.duration,
          budget_level: preferences.budget,
          travelers: preferences.travelers,
          interests: preferences.interests,
          updated_at: new Date().toISOString(),
        });
      },

      // Budget
      budget: initialBudget,
      fetchBudget: async () => {
        const { user } = get();
        if (!user) return;

        const { data: budgetData } = await supabase
          .from('budgets')
          .select('*, expenses(*)')
          .eq('user_id', user.id)
          .single();

        if (budgetData) {
          const expenses = budgetData.expenses || [];
          const spent = expenses.reduce((acc: number, curr: { amount: string | number }) => acc + Number(curr.amount), 0);
          set({
            budget: {
              total: Number(budgetData.total_amount),
              spent,
              remaining: Number(budgetData.total_amount) - spent,
              expenses: expenses.map((e: { id: string; category: string; amount: string | number; spent_at: string; description: string }) => ({
                id: e.id,
                category: e.category,
                amount: Number(e.amount),
                date: e.spent_at,
                description: e.description,
              })),
            },
          });
        }
      },

      addExpense: async (expense) => {
        const { user, budget } = get();
        if (!user) return;

        let budgetId;
        const { data: existingBudget } = await supabase
          .from('budgets')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!existingBudget) {
          const { data: newBudget } = await supabase
            .from('budgets')
            .insert({ user_id: user.id, total_amount: budget.total })
            .select()
            .single();
          budgetId = newBudget?.id;
        } else {
          budgetId = existingBudget.id;
        }

        if (budgetId) {
          const { data: newExpense } = await supabase
            .from('expenses')
            .insert({
              budget_id: budgetId,
              category: expense.category,
              amount: expense.amount,
              description: expense.description,
              spent_at: new Date().toISOString(),
            })
            .select()
            .single();

          if (newExpense) {
            get().fetchBudget(); // Refresh budget state
          }
        }
      },

      removeExpense: async (id) => {
        const { error } = await supabase.from('expenses').delete().eq('id', id);
        if (!error) {
          get().fetchBudget();
        }
      },

      updateBudget: async (total) => {
        const { user } = get();
        if (!user) return;

        await supabase.from('budgets').upsert({
          user_id: user.id,
          total_amount: total,
        }, { onConflict: 'user_id' });

        get().fetchBudget();
      },

      // Chat
      chatMessages: [
        {
          id: 'welcome',
          role: 'assistant',
          content: "Hello! I'm your Travora AI travel assistant. How can I help you plan your perfect trip today?",
          timestamp: new Date().toISOString(),
        },
      ],
      fetchChatHistory: async () => {
        const { user } = get();
        if (!user) return;

        const { data } = await supabase
          .from('chat_messages')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: true });

        if (data && data.length > 0) {
          set({
            chatMessages: [
              ...get().chatMessages.filter(m => m.id === 'welcome'),
              ...data.map((m: { id: string; role: 'user' | 'assistant'; content: string; created_at: string }) => ({
                id: m.id,
                role: m.role,
                content: m.content,
                timestamp: m.created_at,
              })),
            ],
          });
        }
      },

      addChatMessage: async (message) => {
        const { user } = get();
        const timestamp = new Date().toISOString();

        // Add to local state first
        set((state) => ({
          chatMessages: [
            ...state.chatMessages,
            {
              ...message,
              id: Date.now().toString(),
              timestamp,
            },
          ],
        }));

        // Persist if logged in
        if (user) {
          await supabase.from('chat_messages').insert({
            user_id: user.id,
            role: message.role,
            content: message.content,
          });
        }
      },

      clearChat: async () => {
        const { user } = get();
        if (user) {
          await supabase.from('chat_messages').delete().eq('user_id', user.id);
        }
        set({
          chatMessages: [
            {
              id: 'welcome',
              role: 'assistant',
              content: "Hello! I'm your Travora AI travel assistant. How can I help you plan your perfect trip today?",
              timestamp: new Date().toISOString(),
            },
          ],
        });
      },
      isChatOpen: false,
      setIsChatOpen: (open) => set({ isChatOpen: open }),

      // Navigation
      currentPage: 'home',
      setCurrentPage: (page) => set({ currentPage: page }),

      // UI State
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'travora-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        preferences: state.preferences,
        budget: state.budget,
      }),
    }
  )
);

"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type {
  AdCampaign,
  AdminUserRow,
  AuditLogEntry,
  BillingCycle,
  CurrencyCode,
  DateRangePreset,
  Expense,
  FeatureFlag,
  IntegrationItem,
  IntegrationProvider,
  NotificationPreference,
  Order,
  PaymentHistoryItem,
  PlanTier,
  Product,
  SavedScenario,
  StoreProfile,
  SupportTicket,
  SyncLogEntry,
  UserSession,
} from "./types";
import {
  DEFAULT_NOTIF_PREFS,
  DEFAULT_STORES,
  DEFAULT_USER,
  SEED_ADMIN_USERS,
  SEED_AUDIT_LOGS,
  SEED_CAMPAIGNS,
  SEED_EXPENSES,
  SEED_FEATURE_FLAGS,
  SEED_INTEGRATIONS,
  SEED_ORDERS,
  SEED_PAYMENTS,
  SEED_PRODUCTS,
  SEED_SCENARIOS,
  SEED_SYNC_LOGS,
  SEED_TICKETS,
} from "./seed";

const STORAGE_KEY = "margin.workspace.v2";

export interface MarginState {
  user: UserSession | null;
  stores: StoreProfile[];
  activeStoreId: string;
  currency: CurrencyCode;
  datePreset: DateRangePreset;
  customFrom: string;
  customTo: string;
  theme: "light" | "dark";
  scenarios: SavedScenario[];
  products: Product[];
  campaigns: AdCampaign[];
  orders: Order[];
  expenses: Expense[];
  integrations: IntegrationItem[];
  syncLogs: SyncLogEntry[];
  payments: PaymentHistoryItem[];
  tickets: SupportTicket[];
  notifPrefs: NotificationPreference;
  adminUsers: AdminUserRow[];
  featureFlags: FeatureFlag[];
  auditLogs: AuditLogEntry[];
}

const initialState: MarginState = {
  user: DEFAULT_USER,
  stores: DEFAULT_STORES,
  activeStoreId: DEFAULT_STORES[0].id,
  currency: "USD",
  datePreset: "30d",
  customFrom: "",
  customTo: "",
  theme: "light",
  scenarios: SEED_SCENARIOS,
  products: SEED_PRODUCTS,
  campaigns: SEED_CAMPAIGNS,
  orders: SEED_ORDERS,
  expenses: SEED_EXPENSES,
  integrations: SEED_INTEGRATIONS,
  syncLogs: SEED_SYNC_LOGS,
  payments: SEED_PAYMENTS,
  tickets: SEED_TICKETS,
  notifPrefs: DEFAULT_NOTIF_PREFS,
  adminUsers: SEED_ADMIN_USERS,
  featureFlags: SEED_FEATURE_FLAGS,
  auditLogs: SEED_AUDIT_LOGS,
};

interface MarginContextValue extends MarginState {
  hydrated: boolean;
  setCurrency: (currency: CurrencyCode) => void;
  setDatePreset: (preset: DateRangePreset) => void;
  setCustomRange: (from: string, to: string) => void;
  toggleTheme: () => void;
  setActiveStoreId: (storeId: string) => void;
  // Auth & onboarding
  loginDemo: (email?: string, fullName?: string) => void;
  registerUser: (fullName: string, email: string) => void;
  verifyEmail: () => void;
  logout: () => void;
  completeOnboarding: (store: Omit<StoreProfile, "id">) => void;
  // Scenarios
  saveScenario: (
    scenario: Omit<SavedScenario, "id" | "createdAt" | "updatedAt">,
    existingId?: string
  ) => SavedScenario;
  deleteScenario: (id: string) => void;
  // Products (with plan-limit guard on Free tier: max 3 products)
  upsertProduct: (
    product: Omit<Product, "id" | "storeId" | "createdAt" | "updatedAt">,
    existingId?: string
  ) => { ok: boolean; error?: string };
  deleteProduct: (id: string) => void;
  // Campaigns
  upsertCampaign: (campaign: Omit<AdCampaign, "id" | "storeId">, existingId?: string) => void;
  deleteCampaign: (id: string) => void;
  // Orders
  upsertOrder: (order: Omit<Order, "id" | "storeId">, existingId?: string) => void;
  deleteOrder: (id: string) => void;
  // Expenses
  upsertExpense: (expense: Omit<Expense, "id" | "storeId">, existingId?: string) => void;
  deleteExpense: (id: string) => void;
  // Integrations
  connectIntegration: (provider: IntegrationProvider, accountLabel: string) => void;
  syncIntegration: (provider: IntegrationProvider) => void;
  toggleAutoSync: (provider: IntegrationProvider) => void;
  disconnectIntegration: (provider: IntegrationProvider) => void;
  // Billing & Subscriptions
  changeSubscription: (plan: PlanTier, billingCycle: BillingCycle) => void;
  // Help Center / Support
  submitTicket: (ticket: Omit<SupportTicket, "id" | "status" | "createdAt">) => void;
  resolveTicket: (id: string) => void;
  // Notifications
  updateNotifPrefs: (patch: Partial<NotificationPreference>) => void;
  // Admin
  toggleAdminUserStatus: (id: string) => void;
  toggleFeatureFlag: (key: string) => void;
  // Reset
  resetDemoData: () => void;
}

const MarginContext = createContext<MarginContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function MarginProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<MarginState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem("margin.workspace.v1");
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<MarginState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          stores: parsed.stores?.length ? parsed.stores : prev.stores,
          scenarios: Array.isArray(parsed.scenarios) ? parsed.scenarios : prev.scenarios,
          products: Array.isArray(parsed.products) ? parsed.products : prev.products,
          campaigns: Array.isArray(parsed.campaigns) ? parsed.campaigns : prev.campaigns,
          orders: Array.isArray(parsed.orders) ? parsed.orders : prev.orders,
          expenses: Array.isArray(parsed.expenses) ? parsed.expenses : prev.expenses,
          integrations: Array.isArray(parsed.integrations) ? parsed.integrations : prev.integrations,
          syncLogs: Array.isArray(parsed.syncLogs) ? parsed.syncLogs : prev.syncLogs,
          payments: Array.isArray(parsed.payments) ? parsed.payments : prev.payments,
          tickets: Array.isArray(parsed.tickets) ? parsed.tickets : prev.tickets,
          adminUsers: Array.isArray(parsed.adminUsers) ? parsed.adminUsers : prev.adminUsers,
          featureFlags: Array.isArray(parsed.featureFlags) ? parsed.featureFlags : prev.featureFlags,
          auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : prev.auditLogs,
          notifPrefs: parsed.notifPrefs ? { ...prev.notifPrefs, ...parsed.notifPrefs } : prev.notifPrefs,
        }));
      }
    } catch {
      // Safe fallback
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (state.theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [state.theme, hydrated]);

  const value = useMemo<MarginContextValue>(() => {
    return {
      ...state,
      hydrated,
      setCurrency: (currency) => setState((s) => ({ ...s, currency })),
      setDatePreset: (datePreset) => setState((s) => ({ ...s, datePreset })),
      setCustomRange: (customFrom, customTo) =>
        setState((s) => ({ ...s, datePreset: "custom", customFrom, customTo })),
      toggleTheme: () =>
        setState((s) => ({ ...s, theme: s.theme === "light" ? "dark" : "light" })),
      setActiveStoreId: (activeStoreId) => setState((s) => ({ ...s, activeStoreId })),

      loginDemo: (email, fullName) =>
        setState((s) => ({
          ...s,
          user: {
            id: s.user?.id ?? "user-demo-1",
            fullName: fullName || s.user?.fullName || "Alex Rivera",
            email: email || s.user?.email || "alex@marginstore.io",
            role: s.user?.role ?? "admin",
            plan: s.user?.plan ?? "starter",
            billingCycle: s.user?.billingCycle ?? "monthly",
            onboardingCompleted: true,
            emailVerified: true,
            isDemo: true,
          },
        })),

      registerUser: (fullName, email) =>
        setState((s) => ({
          ...s,
          user: {
            id: makeId("user"),
            fullName,
            email,
            role: "user",
            plan: "free",
            billingCycle: "monthly",
            onboardingCompleted: false,
            emailVerified: false,
            isDemo: false,
          },
        })),

      verifyEmail: () =>
        setState((s) => ({
          ...s,
          user: s.user ? { ...s.user, emailVerified: true } : s.user,
        })),

      logout: () => setState((s) => ({ ...s, user: null })),

      completeOnboarding: (storeInput) =>
        setState((s) => {
          const newStore: StoreProfile = { ...storeInput, id: makeId("store") };
          return {
            ...s,
            stores: [newStore, ...s.stores],
            activeStoreId: newStore.id,
            currency: newStore.currency,
            user: s.user ? { ...s.user, onboardingCompleted: true } : DEFAULT_USER,
          };
        }),

      saveScenario: (input, existingId) => {
        const now = new Date().toISOString();
        let saved!: SavedScenario;
        setState((s) => {
          const existing = existingId ? s.scenarios.find((x) => x.id === existingId) : undefined;
          if (existing) {
            saved = { ...existing, ...input, updatedAt: now };
            return {
              ...s,
              scenarios: s.scenarios.map((x) => (x.id === existingId ? saved : x)),
            };
          }
          saved = { ...input, id: makeId("scn"), createdAt: now, updatedAt: now };
          return { ...s, scenarios: [saved, ...s.scenarios] };
        });
        return saved;
      },

      deleteScenario: (id) =>
        setState((s) => ({
          ...s,
          scenarios: s.scenarios.filter((x) => x.id !== id),
        })),

      upsertProduct: (input, existingId) => {
        const plan = state.user?.plan ?? "free";
        if (!existingId && plan === "free" && state.products.length >= 3) {
          return {
            ok: false,
            error: "Free plan limit reached (3 saved products). Upgrade to Starter or Pro for unlimited products.",
          };
        }
        setState((s) => {
          const now = new Date().toISOString().slice(0, 10);
          if (existingId) {
            return {
              ...s,
              products: s.products.map((p) =>
                p.id === existingId ? { ...p, ...input, updatedAt: now } : p
              ),
            };
          }
          const created: Product = {
            ...input,
            id: makeId("prod"),
            storeId: s.activeStoreId,
            createdAt: now,
            updatedAt: now,
          };
          return { ...s, products: [created, ...s.products] };
        });
        return { ok: true };
      },

      deleteProduct: (id) =>
        setState((s) => ({
          ...s,
          products: s.products.filter((p) => p.id !== id),
        })),

      upsertCampaign: (input, existingId) =>
        setState((s) => {
          if (existingId) {
            return {
              ...s,
              campaigns: s.campaigns.map((c) => (c.id === existingId ? { ...c, ...input } : c)),
            };
          }
          const created: AdCampaign = {
            ...input,
            id: makeId("camp"),
            storeId: s.activeStoreId,
          };
          return { ...s, campaigns: [created, ...s.campaigns] };
        }),

      deleteCampaign: (id) =>
        setState((s) => ({
          ...s,
          campaigns: s.campaigns.filter((c) => c.id !== id),
        })),

      upsertOrder: (input, existingId) =>
        setState((s) => {
          if (existingId) {
            return {
              ...s,
              orders: s.orders.map((o) => (o.id === existingId ? { ...o, ...input } : o)),
            };
          }
          const created: Order = {
            ...input,
            id: makeId("ord"),
            storeId: s.activeStoreId,
          };
          return { ...s, orders: [created, ...s.orders] };
        }),

      deleteOrder: (id) =>
        setState((s) => ({
          ...s,
          orders: s.orders.filter((o) => o.id !== id),
        })),

      upsertExpense: (input, existingId) =>
        setState((s) => {
          if (existingId) {
            return {
              ...s,
              expenses: s.expenses.map((e) => (e.id === existingId ? { ...e, ...input } : e)),
            };
          }
          const created: Expense = {
            ...input,
            id: makeId("exp"),
            storeId: s.activeStoreId,
          };
          return { ...s, expenses: [created, ...s.expenses] };
        }),

      deleteExpense: (id) =>
        setState((s) => ({
          ...s,
          expenses: s.expenses.filter((e) => e.id !== id),
        })),

      connectIntegration: (provider, accountLabel) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          return {
            ...s,
            integrations: s.integrations.map((item) =>
              item.provider === provider
                ? {
                    ...item,
                    status: "connected",
                    accountLabel: accountLabel || item.accountLabel || "Authorized Account",
                    lastSyncedAt: ts,
                    lastError: undefined,
                  }
                : item
            ),
            syncLogs: [
              {
                id: makeId("log"),
                provider,
                status: "success",
                recordsSynced: 18,
                message: `Connected ${provider} via OAuth and completed initial sync.`,
                timestamp: ts,
              },
              ...s.syncLogs,
            ],
            auditLogs: [
              {
                id: makeId("aud"),
                actor: s.user?.email ?? "user",
                action: "CONNECTED_INTEGRATION",
                target: `${provider} (${accountLabel || "OAuth"})`,
                timestamp: ts,
              },
              ...s.auditLogs,
            ],
          };
        }),

      syncIntegration: (provider) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          return {
            ...s,
            integrations: s.integrations.map((item) =>
              item.provider === provider
                ? { ...item, status: "connected", lastSyncedAt: ts, lastError: undefined }
                : item
            ),
            syncLogs: [
              {
                id: makeId("log"),
                provider,
                status: "success",
                recordsSynced: Math.floor(Math.random() * 25) + 5,
                message: `Manual sync completed cleanly for ${provider}.`,
                timestamp: ts,
              },
              ...s.syncLogs,
            ],
          };
        }),

      toggleAutoSync: (provider) =>
        setState((s) => ({
          ...s,
          integrations: s.integrations.map((item) =>
            item.provider === provider ? { ...item, autoSync: !item.autoSync } : item
          ),
        })),

      disconnectIntegration: (provider) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          return {
            ...s,
            integrations: s.integrations.map((item) =>
              item.provider === provider
                ? { ...item, status: "disconnected", autoSync: false, lastError: undefined }
                : item
            ),
            auditLogs: [
              {
                id: makeId("aud"),
                actor: s.user?.email ?? "user",
                action: "DISCONNECTED_INTEGRATION",
                target: provider,
                timestamp: ts,
              },
              ...s.auditLogs,
            ],
          };
        }),

      changeSubscription: (plan, billingCycle) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          const monthlyPrice = plan === "pro" ? 19 : plan === "starter" ? 9 : 0;
          const amount =
            plan === "free"
              ? 0
              : billingCycle === "yearly"
                ? Number((monthlyPrice * 12 * 0.8).toFixed(2))
                : monthlyPrice;

          return {
            ...s,
            user: s.user
              ? { ...s.user, plan, billingCycle }
              : { ...DEFAULT_USER, plan, billingCycle },
            payments:
              amount > 0
                ? [
                    {
                      id: makeId("pay"),
                      invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
                      plan,
                      billingCycle,
                      amount,
                      currency: "USD",
                      status: "succeeded",
                      date: new Date().toISOString().slice(0, 10),
                    },
                    ...s.payments,
                  ]
                : s.payments,
            auditLogs: [
              {
                id: makeId("aud"),
                actor: s.user?.email ?? "user",
                action: "SUBSCRIPTION_CHANGED",
                target: `${plan.toUpperCase()} (${billingCycle})`,
                timestamp: ts,
              },
              ...s.auditLogs,
            ],
          };
        }),

      submitTicket: (ticket) =>
        setState((s) => ({
          ...s,
          tickets: [
            {
              ...ticket,
              id: makeId("tkt"),
              status: "open",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...s.tickets,
          ],
        })),

      resolveTicket: (id) =>
        setState((s) => ({
          ...s,
          tickets: s.tickets.map((t) => (t.id === id ? { ...t, status: "resolved" } : t)),
        })),

      updateNotifPrefs: (patch) =>
        setState((s) => ({
          ...s,
          notifPrefs: { ...s.notifPrefs, ...patch },
        })),

      toggleAdminUserStatus: (id) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          return {
            ...s,
            adminUsers: s.adminUsers.map((u) =>
              u.id === id
                ? { ...u, status: u.status === "active" ? "suspended" : "active" }
                : u
            ),
            auditLogs: [
              {
                id: makeId("aud"),
                actor: s.user?.email ?? "admin",
                action: "TOGGLED_USER_STATUS",
                target: id,
                timestamp: ts,
              },
              ...s.auditLogs,
            ],
          };
        }),

      toggleFeatureFlag: (key) =>
        setState((s) => {
          const ts = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
          return {
            ...s,
            featureFlags: s.featureFlags.map((f) =>
              f.key === key ? { ...f, enabled: !f.enabled } : f
            ),
            auditLogs: [
              {
                id: makeId("aud"),
                actor: s.user?.email ?? "admin",
                action: "TOGGLED_FEATURE_FLAG",
                target: key,
                timestamp: ts,
              },
              ...s.auditLogs,
            ],
          };
        }),

      resetDemoData: () =>
        setState((s) => ({
          ...initialState,
          theme: s.theme,
        })),
    };
  }, [state, hydrated]);

  return <MarginContext.Provider value={value}>{children}</MarginContext.Provider>;
}

export function useMargin() {
  const ctx = useContext(MarginContext);
  if (!ctx) throw new Error("useMargin must be used within MarginProvider");
  return ctx;
}

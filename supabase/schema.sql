-- Margin — PostgreSQL / Supabase Production Schema (PRD §21)
-- Covers Phases 2–5: Users, Stores, Products, Product_Costs, Product_Scenarios,
-- Orders, Order_Items, Ad_Campaigns, Ad_Performance, Expenses, Refunds,
-- Integrations, Subscriptions, Payments, Reports, Audit_Logs.

create extension if not exists "pgcrypto";

-- 1. Users profile (mirrors auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  experience_level text check (experience_level in ('beginner', 'intermediate', 'advanced', 'agency')),
  default_currency text not null default 'USD',
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Stores
create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  platform text not null default 'shopify' check (platform in ('shopify', 'woocommerce', 'custom', 'other')),
  country text not null default 'US',
  currency text not null default 'USD',
  monthly_order_estimate integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  sku text not null,
  description text,
  image_url text,
  supplier_name text,
  category text,
  purchase_cost numeric(12,4) not null default 0,
  shipping_cost numeric(12,4) not null default 0,
  selling_price numeric(12,4) not null default 0,
  advertising_cost numeric(12,4) not null default 0,
  payment_fee_pct numeric(6,3) not null default 2.9,
  refund_allowance_pct numeric(6,3) not null default 3.0,
  other_costs numeric(12,4) not null default 0,
  currency text not null default 'USD',
  status text not null default 'active' check (status in ('active', 'draft', 'testing', 'profitable', 'unprofitable', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Product_Costs (Historical audit trail)
create table if not exists public.product_costs (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  purchase_cost numeric(12,4) not null,
  shipping_cost numeric(12,4) not null,
  selling_price numeric(12,4) not null,
  currency text not null default 'USD',
  effective_from timestamptz not null default now()
);

-- 5. Product_Scenarios (Saved Profit Calculator scenarios)
create table if not exists public.product_scenarios (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  currency text not null default 'USD',
  selling_price numeric(12,4) not null,
  product_cost numeric(12,4) not null,
  shipping_cost numeric(12,4) not null,
  payment_fee_pct numeric(6,3) not null,
  advertising_cost numeric(12,4) not null,
  refund_allowance_pct numeric(6,3) not null,
  other_costs numeric(12,4) not null default 0,
  order_volume integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  order_number text not null,
  customer_name text not null,
  selling_price numeric(12,4) not null,
  product_cost numeric(12,4) not null,
  shipping_cost numeric(12,4) not null,
  ad_cost_allocation numeric(12,4) not null default 0,
  payment_fee numeric(12,4) not null default 0,
  currency text not null default 'USD',
  order_date timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded', 'partially_refunded')),
  refund_status text not null default 'none' check (refund_status in ('none', 'partial', 'full')),
  created_at timestamptz not null default now()
);

-- 7. Order_Items
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null default 1 check (quantity > 0),
  unit_price numeric(12,4) not null,
  unit_cost numeric(12,4) not null
);

-- 8. Ad_Campaigns
create table if not exists public.ad_campaigns (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  name text not null,
  platform text not null check (platform in ('meta', 'tiktok', 'google', 'manual')),
  start_date date not null,
  end_date date,
  total_spend numeric(12,4) not null default 0,
  impressions integer not null default 0,
  clicks integer not null default 0,
  conversions integer not null default 0,
  revenue_generated numeric(12,4) not null default 0,
  currency text not null default 'USD',
  status text not null default 'active' check (status in ('active', 'paused', 'completed', 'draft')),
  created_at timestamptz not null default now()
);

-- 9. Ad_Performance (Daily snapshots)
create table if not exists public.ad_performance (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.ad_campaigns(id) on delete cascade,
  metric_date date not null,
  spend numeric(12,4) not null default 0,
  impressions integer not null default 0,
  clicks integer not null default 0,
  conversions integer not null default 0,
  revenue numeric(12,4) not null default 0
);

-- 10. Expenses
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  category text not null check (category in (
    'product_purchases', 'shipping', 'advertising', 'software_subscriptions',
    'store_subscriptions', 'payment_gateway_fees', 'packaging', 'employee_expenses', 'other'
  )),
  amount numeric(12,4) not null,
  currency text not null default 'USD',
  expense_date date not null default current_date,
  payment_method text,
  notes text,
  receipt_url text,
  is_order_allocated boolean not null default false,
  created_at timestamptz not null default now()
);

-- 11. Refunds
create table if not exists public.refunds (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  amount numeric(12,4) not null,
  currency text not null default 'USD',
  reason text,
  refunded_at timestamptz not null default now()
);

-- 12. Integrations
create table if not exists public.integrations (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  provider text not null check (provider in ('shopify', 'woocommerce', 'meta_ads', 'tiktok_ads', 'google_ads', 'stripe', 'paypal')),
  status text not null default 'disconnected' check (status in ('connected', 'disconnected', 'error', 'syncing')),
  last_synced_at timestamptz,
  last_error text,
  created_at timestamptz not null default now()
);

-- 13. Subscriptions
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'starter', 'pro')),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('monthly', 'yearly')),
  status text not null default 'active' check (status in ('active', 'past_due', 'cancelled', 'trialing')),
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);

-- 14. Payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  amount numeric(12,2) not null,
  currency text not null default 'USD',
  status text not null check (status in ('succeeded', 'failed', 'pending', 'refunded')),
  invoice_url text,
  paid_at timestamptz not null default now()
);

-- 15. Reports
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  report_type text not null,
  format text not null check (format in ('csv', 'excel', 'pdf')),
  date_from date not null,
  date_to date not null,
  currency text not null default 'USD',
  created_at timestamptz not null default now()
);

-- 16. Audit_Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security across all user-scoped tables
alter table public.users enable row level security;
alter table public.stores enable row level security;
alter table public.products enable row level security;
alter table public.product_costs enable row level security;
alter table public.product_scenarios enable row level security;
alter table public.orders enable row level security;
alter table public.ad_campaigns enable row level security;
alter table public.expenses enable row level security;
alter table public.refunds enable row level security;
alter table public.integrations enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.reports enable row level security;

create policy "Users own profile" on public.users for all using (auth.uid() = id);
create policy "Users own stores" on public.stores for all using (auth.uid() = user_id);
create policy "Users own products" on public.products for all using (auth.uid() = user_id);
create policy "Users own product_costs" on public.product_costs for all using (auth.uid() = user_id);
create policy "Users own scenarios" on public.product_scenarios for all using (auth.uid() = user_id);
create policy "Users own orders" on public.orders for all using (auth.uid() = user_id);
create policy "Users own campaigns" on public.ad_campaigns for all using (auth.uid() = user_id);
create policy "Users own expenses" on public.expenses for all using (auth.uid() = user_id);
create policy "Users own refunds" on public.refunds for all using (auth.uid() = user_id);
create policy "Users own integrations" on public.integrations for all using (auth.uid() = user_id);
create policy "Users own subscriptions" on public.subscriptions for all using (auth.uid() = user_id);
create policy "Users own payments" on public.payments for all using (auth.uid() = user_id);
create policy "Users own reports" on public.reports for all using (auth.uid() = user_id);

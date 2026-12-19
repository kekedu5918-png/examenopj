-- Pass annuel : achat unique, 12 mois glissants Stripe (mode payment), distinct des abonnements.
create table if not exists public.premium_passes (
  id text primary key,
  user_id uuid references auth.users not null,
  stripe_customer_id text,
  stripe_checkout_session_id text not null unique,
  stripe_payment_intent_id text unique,
  stripe_charge_id text unique,
  price_id text references public.prices,
  amount_total integer,
  currency text,
  status text not null default 'active' check (status in ('active', 'refunded', 'expired')),
  purchased_at timestamptz not null default now(),
  access_until timestamptz not null,
  refunded_at timestamptz,
  metadata jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.premium_passes is 'Achats uniques Pass annuel 12 mois (Stripe Checkout mode payment). Écriture service role uniquement via webhook.';

create index if not exists premium_passes_user_status_idx
  on public.premium_passes (user_id, status, access_until desc);

alter table public.premium_passes enable row level security;

drop policy if exists "Can only view own premium passes." on public.premium_passes;
create policy "Can only view own premium passes."
  on public.premium_passes for select
  using (auth.uid() = user_id);

# Connexion Google (Supabase Auth)

Le code envoie `signInWithOAuth({ provider: 'google' })` avec
`redirectTo = https://www.examenopj.fr/auth/callback` en production
(fallback `getSiteUrl()` si `NEXT_PUBLIC_SITE_URL` est absent).
La route `src/app/(auth)/auth/callback/route.ts` échange le code PKCE.

Si le navigateur affiche une page JSON Supabase avec HTTP 400 sur
`/auth/v1/authorize?provider=google`, le provider Google n'est pas activé
ou incomplet dans le projet Supabase de production. Ce n'est pas un bug
du bouton : Supabase refuse avant même d'appeler Google.

## Configuration requise (une seule fois, dashboards)

Projet Supabase production : `cwsbxytdwlewdeshuxyd`.

1. Google Cloud Console → Google Auth Platform → Clients → créer un
   client OAuth **Web application** :
   - Authorized JavaScript origins :
     - `https://www.examenopj.fr`
     - `https://examenopj.fr`
   - Authorized redirect URIs (exactement, sans slash final) :
     - `https://cwsbxytdwlewdeshuxyd.supabase.co/auth/v1/callback`
2. Supabase Dashboard → projet `cwsbxytdwlewdeshuxyd` → Authentication →
   Sign In / Providers → Google : activer, coller le Client ID et le
   Client Secret du client Google ci-dessus, Save.
   Ne jamais mettre ces valeurs dans le dépôt ni dans le chat.
3. Supabase Dashboard → Authentication → URL Configuration :
   - Site URL : `https://www.examenopj.fr`
   - Redirect URLs :
     - `https://www.examenopj.fr/auth/callback`
     - `https://examenopj.fr/auth/callback`
     - `https://*-kekedu5918-8767s-projects.vercel.app/auth/callback`
     - `http://localhost:3000/auth/callback`

Ensuite, tester en navigation privée sur `https://www.examenopj.fr/login`
→ « Continuer avec Google » : l'écran de consentement Google doit
s'afficher, puis retour sur `/auth/callback` et redirection compte ou
onboarding. Repli si Google refuse : connexion e-mail, inchangée.

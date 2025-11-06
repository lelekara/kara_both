// lib/supabaseAdmin.ts

import { createClient } from '@supabase/supabase-js'

// Valider que les variables d'environnement sont présentes au démarrage
if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error("Variable d'environnement manquante : NEXT_PUBLIC_SUPABASE_URL")
}
if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error("Variable d'environnement manquante : SUPABASE_SERVICE_ROLE_KEY")
}

/**
 * Crée un client Supabase "Admin" qui utilise la clé SERVICE_ROLE.
 * * NE JAMAIS utiliser ce client côté client (dans un composant "use client").
 * Il est réservé à une utilisation côté serveur (API Routes, Server Components, Cron Jobs).
 */
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      // Il est important de désactiver autoRefreshToken avec la clé de service
      autoRefreshToken: false,
      persistSession: false
    }
  }
)
const env=import.meta.env || {};
export const supabaseUrl=String(env.VITE_SUPABASE_URL||'').trim();
export const supabaseAnonKey=String(env.VITE_SUPABASE_ANON_KEY||'').trim();
export const turnstileSiteKey=String(env.VITE_TURNSTILE_SITE_KEY||'').trim();

export const isSupabaseConfigured=Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(supabaseUrl)
);

// Loaded only when configured, so the demo site does not download the Supabase code.
export const supabase=isSupabaseConfigured
  ? (await import('@supabase/supabase-js')).createClient(supabaseUrl,supabaseAnonKey,{
      auth:{
        autoRefreshToken:true,
        persistSession:true,
        detectSessionInUrl:true,
        flowType:'pkce'
      }
    })
  : null;

export function requireSupabase() {
  if(!supabase) {
    throw new Error('Supabase ulanmagan. VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY sozlang.');
  }
  return supabase;
}

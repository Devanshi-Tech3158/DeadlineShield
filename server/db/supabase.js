/**
 * DeadlineShield Supabase Database Client
 * Handles connection, queries, and fallback detection
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

let supabase = null;
let isConfigured = false;

if (supabaseUrl && supabaseKey && supabaseUrl !== 'your_supabase_project_url' && supabaseKey !== 'your_supabase_anon_key') {
  try {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });
    isConfigured = true;
    console.log('[DeadlineShield DB] Supabase client initialized with endpoint:', supabaseUrl);
  } catch (err) {
    console.warn('[DeadlineShield DB] Failed to initialize Supabase client:', err.message);
    isConfigured = false;
  }
} else {
  console.log('[DeadlineShield DB] Supabase credentials not set in .env. Running in Hybrid Local Database Mode.');
}

async function testConnection() {
  if (!isConfigured || !supabase) {
    return {
      connected: false,
      reason: 'Supabase credentials (SUPABASE_URL and SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY) are not configured in backend .env'
    };
  }

  try {
    const { data, error } = await supabase.from('tasks').select('count', { count: 'exact', head: true });
    if (error) {
      return { connected: false, reason: error.message };
    }
    return { connected: true, taskCount: data || 0 };
  } catch (err) {
    return { connected: false, reason: err.message };
  }
}

module.exports = {
  supabase,
  isConfigured: () => isConfigured,
  testConnection
};

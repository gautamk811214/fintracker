import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jntyxpagiojzhszcpi.supabase.co';
const supabaseAnonKey = 'sb_publishable_jkHiSg-NernBdV7bFSd90w_72yoFQ2a';   // ← yeh key aapki hai

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
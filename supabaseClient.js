import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ucdynqjihfnneewsussh.supabase.co';
const supabaseKey = 'sb_publishable_WsfumcwI1RvPOS9gi6gZtA_8Ym0e1sa';

export const supabase = createClient(supabaseUrl, supabaseKey);
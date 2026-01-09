const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const SUPABASE_KEY = 'SUPABASE_CLIENT_API_KEY';
const SERVICE_KEY = 'SUPABASE_SERVICE_KEY';

const supabaseUrl = 'https://ygycvitbunrsydyalzqe.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'sb_publishable_j5GJ1GXYmo23HimKAnUtAA_8Q6KZLbn';
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;

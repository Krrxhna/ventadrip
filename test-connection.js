const supabase = require('./db');

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    console.log('URL:', supabase.supabaseUrl);
    console.log('Key:', supabase.supabaseKey ? 'Present' : 'Missing');

    // Try to get the current user (should be null for anonymous)
    const { data: user, error: userError } = await supabase.auth.getUser();
    if (userError) {
      console.log('Auth error (expected for anonymous):', userError.message);
    } else {
      console.log('Current user:', user);
    }

    // Try to list tables or something simple
    const { data, error } = await supabase.from('products').select('count').limit(1);
    if (error) {
      console.error('Error accessing products table:', error);
    } else {
      console.log('Successfully accessed products table');
    }
  } catch (error) {
    console.error('Connection test failed:', error);
  }
}

testConnection();

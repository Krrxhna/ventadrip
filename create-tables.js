const supabase = require('./db');

async function createTables() {
  try {
    console.log('Creating tables in Supabase...');

    // Create products table
    const { error: productsError } = await supabase.rpc('create_products_table', {});
    if (productsError && !productsError.message.includes('already exists')) {
      console.error('Error creating products table:', productsError);
    } else {
      console.log('Products table created or already exists.');
    }

    // Create users table
    const { error: usersError } = await supabase.rpc('create_users_table', {});
    if (usersError && !usersError.message.includes('already exists')) {
      console.error('Error creating users table:', usersError);
    } else {
      console.log('Users table created or already exists.');
    }

    // Create carts table
    const { error: cartsError } = await supabase.rpc('create_carts_table', {});
    if (cartsError && !cartsError.message.includes('already exists')) {
      console.error('Error creating carts table:', cartsError);
    } else {
      console.log('Carts table created or already exists.');
    }

    // Create orders table
    const { error: ordersError } = await supabase.rpc('create_orders_table', {});
    if (ordersError && !ordersError.message.includes('already exists')) {
      console.error('Error creating orders table:', ordersError);
    } else {
      console.log('Orders table created or already exists.');
    }

    console.log('Tables creation completed.');
  } catch (error) {
    console.error('Error:', error);
  }
}

createTables();

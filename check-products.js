const supabase = require('./db');

async function checkProducts() {
  try {
    console.log('Checking products in Supabase...');
    const { data: products, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
      return;
    }

    console.log(`Found ${products.length} products:`);
    products.forEach(product => {
      console.log(`- ${product.name}: $${product.price}`);
    });

    if (products.length === 0) {
      console.log('No products found. You may need to seed the database.');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkProducts();

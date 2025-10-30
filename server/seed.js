const pool = require('./db');

const seedProducts = async () => {
  const products = [
    // Electronics
    {
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life',
      price: 15999,
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'electronics'
    },
    {
      name: 'Smart LED TV 55"',
      description: '4K Ultra HD Smart LED TV with Android OS and voice control',
      price: 45999,
      image_url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
      category: 'electronics'
    },
    {
      name: 'Gaming Mouse RGB',
      description: 'High-precision gaming mouse with customizable RGB lighting and 16000 DPI',
      price: 2999,
      image_url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
      category: 'electronics'
    },
    {
      name: 'Bluetooth Speaker',
      description: 'Portable waterproof Bluetooth speaker with 360° sound and 12-hour battery',
      price: 4999,
      image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
      category: 'electronics'
    },

    // Mobiles
    {
      name: 'iPhone 15 Pro',
      description: 'Latest iPhone with Pro camera system, A17 Pro chip, and titanium design',
      price: 134900,
      image_url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
      category: 'mobiles'
    },
    {
      name: 'Samsung Galaxy S24 Ultra',
      description: 'Premium Android smartphone with S Pen, 200MP camera, and AI features',
      price: 124999,
      image_url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
      category: 'mobiles'
    },
    {
      name: 'OnePlus 12',
      description: 'Flagship killer with Snapdragon 8 Gen 3, 100W charging, and Hasselblad camera',
      price: 69999,
      image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      category: 'mobiles'
    },

    // Laptops
    {
      name: 'MacBook Pro 16"',
      description: 'Powerful laptop with M3 Max chip, 32GB RAM, and stunning Liquid Retina XDR display',
      price: 249900,
      image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
      category: 'laptops'
    },
    {
      name: 'Dell XPS 13',
      description: 'Ultra-portable laptop with Intel i7, 16GB RAM, and InfinityEdge display',
      price: 89999,
      image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
      category: 'laptops'
    },
    {
      name: 'ASUS ROG Gaming Laptop',
      description: 'High-performance gaming laptop with RTX 4070, i9 processor, and RGB keyboard',
      price: 149999,
      image_url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
      category: 'laptops'
    },

    // Household
    {
      name: 'Automatic Coffee Maker',
      description: 'Programmable coffee maker with thermal carafe and 12-cup capacity',
      price: 8999,
      image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      category: 'household'
    },
    {
      name: 'Robot Vacuum Cleaner',
      description: 'Smart robot vacuum with app control, scheduling, and obstacle avoidance',
      price: 24999,
      image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
      category: 'household'
    },
    {
      name: 'Air Purifier',
      description: 'HEPA air purifier with UV light, removes 99.97% of airborne particles',
      price: 15999,
      image_url: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500',
      category: 'household'
    },
    {
      name: 'Electric Kettle',
      description: 'Fast-boiling electric kettle with auto shut-off and 1.7L capacity',
      price: 1999,
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
      category: 'household'
    },

    // Cosmetics
    {
      name: 'Luxury Skincare Set',
      description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer',
      price: 4999,
      image_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500',
      category: 'cosmetics'
    },
    {
      name: 'Professional Hair Dryer',
      description: 'Ionic hair dryer with multiple heat settings and diffuser attachment',
      price: 3999,
      image_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500',
      category: 'cosmetics'
    },
    {
      name: 'Makeup Palette',
      description: 'Professional 24-color eyeshadow palette with matte and shimmer shades',
      price: 2499,
      image_url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
      category: 'cosmetics'
    },
    {
      name: 'Perfume Gift Set',
      description: 'Luxury perfume set with Eau de Parfum, body mist, and travel size',
      price: 5999,
      image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
      category: 'cosmetics'
    },

    // Fashion
    {
      name: 'Designer Watch',
      description: 'Elegant stainless steel watch with leather strap and sapphire crystal',
      price: 29999,
      image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'fashion'
    },
    {
      name: 'Running Shoes',
      description: 'Premium running shoes with advanced cushioning and breathable mesh',
      price: 8999,
      image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      category: 'fashion'
    },
    {
      name: 'Leather Wallet',
      description: 'Genuine leather wallet with RFID protection and multiple card slots',
      price: 2999,
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      category: 'fashion'
    }
  ];

  try {
    for (const product of products) {
      const query = `
        INSERT INTO products (name, description, price, image_url, category)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT DO NOTHING
      `;
      await pool.query(query, [product.name, product.description, product.price, product.image_url, product.category]);
    }
    console.log('Products seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

const runSeed = async () => {
  try {
    await seedProducts();
    console.log('Seeding completed');
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    pool.end();
  }
};

runSeed();

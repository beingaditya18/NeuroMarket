#!/usr/bin/env node

/**
 * Database Migration Script
 * Sets up initial database schema and indices in Vercel KV
 */

const { kv } = require('@vercel/kv');

async function runMigrations() {
  console.log('🚀 Starting database migrations...\n');
  
  try {
    // Check KV connection
    await kv.ping();
    console.log('✅ Connected to Vercel KV database');
    
    // Initialize platform metrics
    const today = new Date().toISOString().split('T')[0];
    const initialMetrics = {
      date: today,
      totalModels: 0,
      activeModels: 0,
      totalUsers: 0,
      activeUsers: 0,
      totalInferences: 0,
      totalRevenue: 0,
      averageModelPrice: 0,
      topCategories: {},
      topModels: []
    };
    
    await kv.set(`analytics:daily:${today}`, initialMetrics);
    console.log('✅ Initialized platform analytics');
    
    // Initialize search indices
    await kv.set('models:popular', []);
    await kv.set('models:recent', []);
    await kv.set('analytics:models:trending', []);
    console.log('✅ Initialized search indices');
    
    // Set up cache keys with TTL
    await kv.setex('cache:models:featured', 3600, []);
    console.log('✅ Initialized cache structures');
    
    // Initialize demo data flag
    await kv.set('system:demo_data_loaded', false);
    console.log('✅ Initialized system flags');
    
    console.log('\n🎉 Database migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    
    if (error.message.includes('KV_REST_API_URL')) {
      console.log('\n💡 Make sure your Vercel KV environment variables are set:');
      console.log('   - KV_REST_API_URL');
      console.log('   - KV_REST_API_TOKEN');
      console.log('\n📚 See .env.example for configuration details');
    }
    
    process.exit(1);
  }
}

// Run migrations
if (require.main === module) {
  runMigrations();
}

module.exports = { runMigrations };
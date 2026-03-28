#!/usr/bin/env node

/**
 * Database Seeding Script
 * Populates the database with sample data for demo mode
 */

const { kv } = require('@vercel/kv');
const crypto = require('crypto');

// Sample AI models for demo
const DEMO_MODELS = [
  {
    id: 'demo-gpt-mini',
    name: 'GPT Mini Text Generator',
    description: 'Lightweight text generation model optimized for serverless deployment',
    longDescription: 'A compact version of GPT designed for quick inference in serverless environments. Perfect for generating short text snippets, completing sentences, or creating simple content.',
    category: 'text-generation',
    subcategory: 'completion',
    creator: '0x1234567890123456789012345678901234567890',
    ipfsHash: 'QmDemo1TextGenerationModel123456789',
    thumbnailUrl: '/demo/models/gpt-mini-thumb.jpg',
    price: 0.001,
    currency: 'ETH',
    totalUsage: 1247,
    totalRevenue: 1.247,
    averageRating: 4.3,
    ratingCount: 89,
    performanceScore: 87,
    modelSize: 45 * 1024 * 1024, // 45MB
    format: 'ONNX',
    tags: ['text', 'generation', 'gpt', 'lightweight'],
    version: '1.2.0',
    license: 'MIT',
    isActive: true,
    isPublic: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'demo-image-classifier',
    name: 'MobileNet Image Classifier',
    description: 'Fast image classification model for common objects and scenes',
    longDescription: 'Based on MobileNetV2 architecture, this model can classify images into 1000+ categories with high accuracy while maintaining fast inference times suitable for web applications.',
    category: 'computer-vision',
    subcategory: 'classification',
    creator: '0x2345678901234567890123456789012345678901',
    ipfsHash: 'QmDemo2ImageClassificationModel789012',
    thumbnailUrl: '/demo/models/mobilenet-thumb.jpg',
    price: 0.0005,
    currency: 'ETH',
    totalUsage: 2156,
    totalRevenue: 1.078,
    averageRating: 4.6,
    ratingCount: 134,
    performanceScore: 92,
    modelSize: 38 * 1024 * 1024, // 38MB
    format: 'TensorFlow',
    tags: ['image', 'classification', 'mobilenet', 'vision'],
    version: '2.1.0',
    license: 'Apache-2.0',
    isActive: true,
    isPublic: true,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'demo-sentiment-analyzer',
    name: 'BERT Sentiment Analyzer',
    description: 'Analyze sentiment in text with high accuracy using BERT',
    longDescription: 'A fine-tuned BERT model specifically trained for sentiment analysis. Can detect positive, negative, and neutral sentiments with confidence scores.',
    category: 'nlp',
    subcategory: 'sentiment-analysis',
    creator: '0x3456789012345678901234567890123456789012',
    ipfsHash: 'QmDemo3SentimentAnalysisModel345678',
    thumbnailUrl: '/demo/models/bert-sentiment-thumb.jpg',
    price: 0.0008,
    currency: 'ETH',
    totalUsage: 892,
    totalRevenue: 0.714,
    averageRating: 4.1,
    ratingCount: 67,
    performanceScore: 89,
    modelSize: 42 * 1024 * 1024, // 42MB
    format: 'PyTorch',
    tags: ['nlp', 'sentiment', 'bert', 'analysis'],
    version: '1.0.3',
    license: 'MIT',
    isActive: true,
    isPublic: true,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Sample users for demo
const DEMO_USERS = [
  {
    address: '0x1234567890123456789012345678901234567890',
    username: 'ai_researcher_alice',
    email: 'alice@example.com',
    avatar: '/demo/avatars/alice.jpg',
    bio: 'AI researcher specializing in lightweight models for edge computing',
    reputation: 95,
    totalEarnings: 2.5,
    totalSpent: 0.8,
    modelsOwned: ['demo-gpt-mini'],
    favoriteModels: ['demo-image-classifier', 'demo-sentiment-analyzer'],
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    lastActive: new Date().toISOString(),
    preferences: {
      notifications: true,
      publicProfile: true,
      defaultCurrency: 'ETH'
    }
  },
  {
    address: '0x2345678901234567890123456789012345678901',
    username: 'vision_expert_bob',
    email: 'bob@example.com',
    avatar: '/demo/avatars/bob.jpg',
    bio: 'Computer vision expert building practical AI solutions',
    reputation: 87,
    totalEarnings: 1.8,
    totalSpent: 1.2,
    modelsOwned: ['demo-image-classifier'],
    favoriteModels: ['demo-gpt-mini'],
    createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    preferences: {
      notifications: false,
      publicProfile: true,
      defaultCurrency: 'ETH'
    }
  }
];

async function seedDatabase() {
  console.log('🌱 Starting database seeding...\n');
  
  try {
    // Check if demo data already loaded
    const demoDataLoaded = await kv.get('system:demo_data_loaded');
    if (demoDataLoaded) {
      console.log('ℹ️  Demo data already loaded. Use --force to reload.');
      return;
    }
    
    // Seed models
    console.log('📦 Seeding demo models...');
    for (const model of DEMO_MODELS) {
      await kv.set(`model:${model.id}`, model);
      console.log(`  ✅ Added model: ${model.name}`);
    }
    
    // Seed users
    console.log('\n👥 Seeding demo users...');
    for (const user of DEMO_USERS) {
      await kv.set(`user:${user.address}`, user);
      await kv.set(`user:${user.address}:models`, user.modelsOwned);
      console.log(`  ✅ Added user: ${user.username}`);
    }
    
    // Update search indices
    console.log('\n🔍 Updating search indices...');
    const modelIds = DEMO_MODELS.map(m => m.id);
    const popularModels = [...modelIds].sort((a, b) => {
      const modelA = DEMO_MODELS.find(m => m.id === a);
      const modelB = DEMO_MODELS.find(m => m.id === b);
      return modelB.totalUsage - modelA.totalUsage;
    });
    const recentModels = [...modelIds].sort((a, b) => {
      const modelA = DEMO_MODELS.find(m => m.id === a);
      const modelB = DEMO_MODELS.find(m => m.id === b);
      return new Date(modelB.createdAt) - new Date(modelA.createdAt);
    });
    
    await kv.set('models:popular', popularModels);
    await kv.set('models:recent', recentModels);
    await kv.set('analytics:models:trending', popularModels.slice(0, 3));
    
    // Update category indices
    const categories = {};
    DEMO_MODELS.forEach(model => {
      if (!categories[model.category]) {
        categories[model.category] = [];
      }
      categories[model.category].push(model.id);
    });
    
    for (const [category, models] of Object.entries(categories)) {
      await kv.set(`models:category:${category}`, models);
    }
    
    // Update platform metrics
    const today = new Date().toISOString().split('T')[0];
    const metrics = {
      date: today,
      totalModels: DEMO_MODELS.length,
      activeModels: DEMO_MODELS.filter(m => m.isActive).length,
      totalUsers: DEMO_USERS.length,
      activeUsers: DEMO_USERS.filter(u => {
        const lastActive = new Date(u.lastActive);
        const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        return lastActive > dayAgo;
      }).length,
      totalInferences: DEMO_MODELS.reduce((sum, m) => sum + m.totalUsage, 0),
      totalRevenue: DEMO_MODELS.reduce((sum, m) => sum + m.totalRevenue, 0),
      averageModelPrice: DEMO_MODELS.reduce((sum, m) => sum + m.price, 0) / DEMO_MODELS.length,
      topCategories: Object.fromEntries(
        Object.entries(categories).map(([cat, models]) => [cat, models.length])
      ),
      topModels: popularModels.slice(0, 5).map(id => {
        const model = DEMO_MODELS.find(m => m.id === id);
        return {
          modelId: id,
          usage: model.totalUsage,
          revenue: model.totalRevenue
        };
      })
    };
    
    await kv.set(`analytics:daily:${today}`, metrics);
    
    // Mark demo data as loaded
    await kv.set('system:demo_data_loaded', true);
    
    console.log('\n📊 Updated analytics and metrics');
    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`\n📈 Seeded ${DEMO_MODELS.length} models and ${DEMO_USERS.length} users`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

// Run seeding
if (require.main === module) {
  const forceReload = process.argv.includes('--force');
  if (forceReload) {
    // Clear demo data flag to allow reloading
    kv.set('system:demo_data_loaded', false).then(() => {
      seedDatabase();
    });
  } else {
    seedDatabase();
  }
}

module.exports = { seedDatabase };
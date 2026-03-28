#!/usr/bin/env node

/**
 * Environment Variables Validation Script
 * Checks that all required environment variables are set for deployment
 */

const fs = require('fs');
const path = require('path');

// Required environment variables for production deployment
const REQUIRED_VARS = {
  // Core application
  'NEXTAUTH_SECRET': 'Authentication secret key',
  'NEXTAUTH_URL': 'Application URL for authentication',
  
  // Database
  'KV_REST_API_URL': 'Vercel KV database URL',
  'KV_REST_API_TOKEN': 'Vercel KV database token',
  
  // IPFS Storage (at least one required)
  'WEB3_STORAGE_TOKEN': 'Web3.Storage API token',
  
  // Blockchain (for production features)
  'NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID': 'WalletConnect project ID',
};

// Optional but recommended variables
const RECOMMENDED_VARS = {
  'HUGGINGFACE_API_TOKEN': 'Hugging Face API for AI inference',
  'PINATA_API_KEY': 'Pinata IPFS backup service',
  'SENTRY_DSN': 'Error tracking with Sentry',
  'NEXT_PUBLIC_GA_MEASUREMENT_ID': 'Google Analytics tracking',
  'UPSTASH_REDIS_REST_URL': 'Rate limiting with Upstash Redis',
};

function checkEnvironmentVariables() {
  console.log('🔍 Checking environment variables...\n');
  
  const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.local';
  const envPath = path.join(process.cwd(), envFile);
  
  // Load environment variables from file if it exists
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const envVars = {};
    
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && !key.startsWith('#') && valueParts.length > 0) {
        envVars[key.trim()] = valueParts.join('=').trim();
      }
    });
    
    // Set environment variables
    Object.entries(envVars).forEach(([key, value]) => {
      if (!process.env[key]) {
        process.env[key] = value;
      }
    });
  }
  
  let hasErrors = false;
  let hasWarnings = false;
  
  // Check required variables
  console.log('✅ Required Variables:');
  Object.entries(REQUIRED_VARS).forEach(([varName, description]) => {
    const value = process.env[varName];
    if (!value || value === 'your-' + varName.toLowerCase().replace(/_/g, '-')) {
      console.log(`❌ ${varName}: Missing or using placeholder value`);
      console.log(`   Description: ${description}`);
      hasErrors = true;
    } else {
      console.log(`✅ ${varName}: Set`);
    }
  });
  
  console.log('\n⚠️  Recommended Variables:');
  Object.entries(RECOMMENDED_VARS).forEach(([varName, description]) => {
    const value = process.env[varName];
    if (!value || value === 'your-' + varName.toLowerCase().replace(/_/g, '-')) {
      console.log(`⚠️  ${varName}: Missing (recommended for full functionality)`);
      console.log(`   Description: ${description}`);
      hasWarnings = true;
    } else {
      console.log(`✅ ${varName}: Set`);
    }
  });
  
  // Check for demo mode
  if (process.env.NEXT_PUBLIC_DEMO_MODE === 'true') {
    console.log('\n🎭 Demo mode is enabled - some features will use mock data');
  }
  
  // Summary
  console.log('\n' + '='.repeat(50));
  if (hasErrors) {
    console.log('❌ Environment check failed! Please set all required variables.');
    console.log('💡 Copy .env.example to .env.local and fill in your values.');
    process.exit(1);
  } else if (hasWarnings) {
    console.log('⚠️  Environment check passed with warnings.');
    console.log('💡 Consider setting recommended variables for full functionality.');
  } else {
    console.log('✅ All environment variables are properly configured!');
  }
  
  console.log('\n📚 For setup instructions, see: README.md');
}

// Run the check
if (require.main === module) {
  checkEnvironmentVariables();
}

module.exports = { checkEnvironmentVariables };
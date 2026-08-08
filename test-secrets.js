#!/usr/bin/env node
/**
 * Project 10: Secrets Drill
 * Test script to demonstrate why .env fails in cloud
 */

require('dotenv').config();

console.log('🔐 Testing Secrets Access...\n');

const secrets = {
  'GITHUB_TOKEN': process.env.GITHUB_TOKEN,
  'DATABASE_URL': process.env.DATABASE_URL,
  'API_KEY': process.env.API_KEY,
  'STRIPE_SECRET': process.env.STRIPE_SECRET
};

let hasAll = true;

console.log('Checking for secrets:');
for (const [name, value] of Object.entries(secrets)) {
  if (value) {
    console.log(`  ✅ ${name}: Found (${value.substring(0, 10)}...)`);
  } else {
    console.log(`  ❌ ${name}: NOT FOUND`);
    hasAll = false;
  }
}

console.log('');

if (hasAll) {
  console.log('✅ All secrets found!');
  console.log('');
  console.log('🏠 LOCAL: This works because .env is here');
  console.log('☁️  CLOUD: This would FAIL because .env is gitignored');
} else {
  console.log('❌ Some secrets missing!');
  console.log('');
  console.log('💡 Two ways to fix:');
  console.log('   1. LOCAL: Create .env file (use .env.example as template)');
  console.log('   2. CLOUD: Use Environment Variables panel in settings');
}

console.log('');
console.log('📚 Key Lesson:');
console.log('   .env files = Local only');
console.log('   Environment Variables panel = Works everywhere');

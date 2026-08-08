#!/usr/bin/env node
/**
 * Project 10: Secrets Drill
 * Demonstrates secure secret management in automation
 * Key: Secrets never logged, never in code, loaded from secure storage
 */

require('dotenv').config();
const crypto = require('crypto');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

class SecretsManager {
  constructor() {
    this.secrets = new Map();
    log('\n' + '═'.repeat(60), 'cyan');
    log('🔐 SECRETS DRILL - Secure Secrets Management', 'cyan');
    log('═'.repeat(60), 'cyan');
    log('\n🎯 Key Concept: Secrets are NEVER exposed in plain text', 'yellow');
    log('   ✓ Loaded from secure storage (.env)', 'green');
    log('   ✓ Masked when displayed', 'green');
    log('   ✓ Never hardcoded in source code', 'green');
    log('   ✓ Not committed to version control\n', 'green');
  }

  // Mask secret for safe display
  maskSecret(secret) {
    if (!secret || secret.length < 8) return '***';
    const visibleChars = 4;
    return secret.substring(0, visibleChars) +
           '*'.repeat(Math.max(secret.length - (visibleChars * 2), 4)) +
           secret.substring(secret.length - visibleChars);
  }

  // Load secrets from environment (secure storage)
  loadSecrets() {
    log('🔍 Loading secrets from secure storage (.env file)...\n', 'yellow');

    const requiredSecrets = [
      'DEPLOY_API_KEY',
      'DATABASE_PASSWORD',
      'SLACK_WEBHOOK',
      'AWS_ACCESS_KEY',
      'AWS_SECRET_KEY'
    ];

    let allLoaded = true;

    requiredSecrets.forEach(key => {
      const value = process.env[key];
      if (value) {
        this.secrets.set(key, value);
        // NEVER log the actual secret!
        log(`   ✓ ${key.padEnd(20)} : ${this.maskSecret(value)}`, 'green');
      } else {
        log(`   ✗ ${key.padEnd(20)} : NOT FOUND`, 'red');
        allLoaded = false;
      }
    });

    console.log('');

    if (!allLoaded) {
      log('⚠️  Some secrets are missing!', 'yellow');
      log('   Make sure .env file exists with all required secrets.\n', 'yellow');
    }

    return allLoaded;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Simulate deployment using secrets
  async simulateDeployment() {
    log('─'.repeat(60), 'cyan');
    log('🚀 SIMULATING DEPLOYMENT WORKFLOW', 'cyan');
    log('─'.repeat(60) + '\n', 'cyan');

    // Step 1: Connect to database
    log('📦 Step 1: Database Connection', 'magenta');
    const dbPassword = this.secrets.get('DATABASE_PASSWORD');

    log(`   Connecting to database...`, 'yellow');
    log(`   Using password: ${this.maskSecret(dbPassword)}`, 'green');
    await this.sleep(600);
    log(`   ✓ Database connected successfully\n`, 'green');

    // Step 2: Deploy to cloud
    log('☁️  Step 2: Cloud Deployment', 'magenta');
    const apiKey = this.secrets.get('DEPLOY_API_KEY');
    const awsAccess = this.secrets.get('AWS_ACCESS_KEY');
    const awsSecret = this.secrets.get('AWS_SECRET_KEY');

    log(`   Authenticating with cloud provider...`, 'yellow');
    log(`   API Key: ${this.maskSecret(apiKey)}`, 'green');
    log(`   AWS Access Key: ${this.maskSecret(awsAccess)}`, 'green');
    log(`   AWS Secret Key: ${this.maskSecret(awsSecret)}`, 'green');
    await this.sleep(800);
    log(`   ✓ Deployment to cloud successful\n`, 'green');

    // Step 3: Send notification
    log('💬 Step 3: Notification', 'magenta');
    const webhook = this.secrets.get('SLACK_WEBHOOK');

    log(`   Sending notification to Slack...`, 'yellow');
    log(`   Webhook URL: ${this.maskSecret(webhook)}`, 'green');
    await this.sleep(400);
    log(`   ✓ Notification sent successfully\n`, 'green');

    log('─'.repeat(60), 'cyan');
    log('✅ DEPLOYMENT COMPLETE!', 'bright');
    log('─'.repeat(60) + '\n', 'cyan');
  }

  // Demonstrate BAD practice (what NOT to do)
  demonstrateBadPractice() {
    log('═'.repeat(60), 'red');
    log('❌ ANTI-PATTERN: What NOT to Do', 'red');
    log('═'.repeat(60) + '\n', 'red');

    log('// BAD EXAMPLE #1: Hardcoded secrets in source code', 'yellow');
    log('const apiKey = "sk_live_1234567890abcdefghij";', 'red');
    log('const dbPassword = "MyP@ssw0rd123!";', 'red');
    log('console.log("Deploying with key:", apiKey);  // ❌ EXPOSED!\n', 'red');

    log('⚠️  Problems with this approach:', 'yellow');
    log('   • Secret visible in source code', 'red');
    log('   • Secret committed to version control (GitHub)', 'red');
    log('   • Secret exposed in logs', 'red');
    log('   • Anyone with code access has the secret', 'red');
    log('   • Cannot change secret without code changes', 'red');
    log('   • Different environments need different code\n', 'red');
  }

  demonstrateGoodPractice() {
    log('═'.repeat(60), 'green');
    log('✅ CORRECT PATTERN: What We Did', 'green');
    log('═'.repeat(60) + '\n', 'green');

    log('1️⃣  Secrets in .env file (not in code)', 'green');
    log('   DEPLOY_API_KEY=actual_key_here', 'cyan');
    log('   DATABASE_PASSWORD=actual_password_here\n', 'cyan');

    log('2️⃣  .env file in .gitignore (never committed)', 'green');
    log('   .env is local-only, never pushed to GitHub\n', 'cyan');

    log('3️⃣  Load secrets at runtime', 'green');
    log('   require("dotenv").config();', 'cyan');
    log('   const apiKey = process.env.DEPLOY_API_KEY;\n', 'cyan');

    log('4️⃣  Mask secrets in logs', 'green');
    log('   console.log("API Key:", maskSecret(apiKey));', 'cyan');
    log('   // Output: "API Key: sk_l***defg"\n', 'cyan');

    log('5️⃣  Each environment has own .env', 'green');
    log('   • Development: .env.development', 'cyan');
    log('   • Production: .env.production', 'cyan');
    log('   • Same code, different secrets\n', 'cyan');

    log('✅ Benefits:', 'bright');
    log('   ✓ Secrets never in source code', 'green');
    log('   ✓ Secrets never in version control', 'green');
    log('   ✓ Secrets never in logs (masked)', 'green');
    log('   ✓ Easy to rotate secrets', 'green');
    log('   ✓ Different secrets per environment', 'green');
    log('   ✓ Code is safe to share publicly\n', 'green');
  }

  demonstrateSecurityChecks() {
    log('═'.repeat(60), 'yellow');
    log('🛡️  SECURITY VALIDATION', 'yellow');
    log('═'.repeat(60) + '\n', 'yellow');

    log('Checking for common security issues...\n', 'cyan');

    // Check 1: .env exists
    const fs = require('fs');
    const envExists = fs.existsSync('.env');
    log(`✓ .env file exists: ${envExists ? 'YES' : 'NO'}`, envExists ? 'green' : 'red');

    // Check 2: .gitignore includes .env
    let gitignoreCorrect = false;
    if (fs.existsSync('.gitignore')) {
      const gitignoreContent = fs.readFileSync('.gitignore', 'utf-8');
      gitignoreCorrect = gitignoreContent.includes('.env');
    }
    log(`✓ .env in .gitignore: ${gitignoreCorrect ? 'YES' : 'NO'}`, gitignoreCorrect ? 'green' : 'red');

    // Check 3: No secrets in this file
    const sourceCode = fs.readFileSync(__filename, 'utf-8');
    const hasHardcodedSecrets = /sk_live|password.*=.*["']/.test(sourceCode);
    log(`✓ No hardcoded secrets in source: ${!hasHardcodedSecrets ? 'YES' : 'NO'}`, !hasHardcodedSecrets ? 'green' : 'red');

    console.log('');
  }
}

async function main() {
  const manager = new SecretsManager();

  // Load secrets
  const loaded = manager.loadSecrets();

  if (!loaded) {
    log('⚠️  Setup Required:', 'yellow');
    log('   1. Copy .env.example to .env', 'cyan');
    log('      Command: cp .env.example .env', 'cyan');
    log('   2. Edit .env with your actual secrets', 'cyan');
    log('   3. Run this script again\n', 'cyan');
    process.exit(1);
  }

  // Simulate deployment
  await manager.simulateDeployment();

  // Educational demonstrations
  manager.demonstrateBadPractice();
  manager.demonstrateGoodPractice();
  manager.demonstrateSecurityChecks();

  // Final summary
  log('═'.repeat(60), 'cyan');
  log('🎯 SECRETS DRILL COMPLETE', 'bright');
  log('═'.repeat(60), 'cyan');
  log('\n📚 Key Takeaways:', 'yellow');
  log('   1. Never hardcode secrets in source code', 'green');
  log('   2. Use environment variables (.env)', 'green');
  log('   3. Add .env to .gitignore', 'green');
  log('   4. Mask secrets in logs', 'green');
  log('   5. Use different secrets per environment\n', 'green');
}

main().catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});

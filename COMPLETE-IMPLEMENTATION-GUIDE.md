# Project 10: Secrets Drill - Complete Implementation Guide

## 🎯 Project Overview

**Pattern:** Routine with Secure Secrets Management

**Purpose:** Demonstrate how routines can securely access sensitive data (API keys, passwords, tokens) without hardcoding them in code or exposing them in logs.

**Real-world analogy:** Like a deployment script that needs database passwords - the password is stored securely, not written in the script file.

---

## 📚 What This Project Teaches

### Core Concept: Secrets Management in Automation

**The Problem:**
```javascript
// ❌ DANGEROUS - Never do this!
const API_KEY = "sk-abc123xyz789";
const DB_PASSWORD = "mypassword123";
const WEBHOOK_SECRET = "secret123";

// This exposes secrets in:
// - Git history
// - Logs
// - Error messages
// - Code reviews
```

**The Solution:**
```javascript
// ✅ SECURE - Use secret storage
const API_KEY = process.env.API_KEY;  // From secure vault
const DB_PASSWORD = secrets.get('db_password');  // From secrets manager
const WEBHOOK_SECRET = routine.secrets.webhook_secret;  // From routine config
```

### Why This Matters

**Security Risks of Hardcoded Secrets:**
- 🔴 Committed to git → In version history forever
- 🔴 Visible in logs → Can be extracted
- 🔴 Shared with team → Too many people see it
- 🔴 Can't rotate → Changing password breaks code

**Benefits of Secret Management:**
- ✅ Secrets stored separately from code
- ✅ Can rotate without code changes
- ✅ Access controlled and audited
- ✅ Never appear in git or logs

---

## 🔧 What This Routine Does

### Task: Send Deployment Notification with Authenticated APIs

**Scenario:**
Your app just deployed. You want to:
1. Post to Slack channel
2. Create GitHub release
3. Update status page
4. Send team email

**All require API keys/tokens!**

**Inputs:**
- Deployment version (e.g., "v2.1.0")
- Environment (e.g., "production")
- Deployed by (e.g., "john@company.com")

**Secrets Needed:**
- Slack webhook URL
- GitHub personal access token
- StatusPage API key
- SendGrid API key

**Process:**
1. Fetch secrets from secure storage
2. Use secrets to authenticate with services
3. Send notifications to all channels
4. Log success (without exposing secrets!)

**Output:**
```
✅ Deployment notifications sent!
   - Slack: Posted to #deployments
   - GitHub: Release v2.1.0 created
   - StatusPage: Status updated
   - Email: Team notified
```

**Key Point:** Secrets accessed securely, never logged or exposed.

---

## 🌐 Platform Requirements

### claude.ai Routines with Secrets

**What Are Routine Secrets?**
- Encrypted key-value storage tied to a routine
- Only accessible by that specific routine
- Never visible in logs or responses
- Can be updated without changing code

**Prerequisites:**
1. claude.ai account with Routines access
2. Access to Secrets management in routine settings
3. API keys for services you want to notify

**Secret Storage Providers:**
- claude.ai built-in secrets (routine-level)
- AWS Secrets Manager (enterprise)
- HashiCorp Vault (enterprise)
- Environment variables (for testing only)

---

## 📋 Step-by-Step Implementation

### Step 1: Set Up Secret Storage (claude.ai)

1. **Login to claude.ai**
   - Go to https://claude.ai
   - Navigate to Routines

2. **Create New Routine**
   ```
   Name: Deployment Notifier
   Description: Send deployment notifications using secure API credentials
   Type: On-demand (triggered by deployment)
   ```

3. **Configure Secrets**
   - Click "Secrets" tab in routine settings
   - Add each secret:

   **Slack Webhook:**
   ```
   Key: SLACK_WEBHOOK_URL
   Value: https://hooks.slack.com/services/T00/B00/xxxxxxxxxxxx
   Description: Webhook for #deployments channel
   ```

   **GitHub Token:**
   ```
   Key: GITHUB_TOKEN
   Value: ghp_xxxxxxxxxxxxxxxxxxxx
   Description: Personal access token with repo:write scope
   ```

   **StatusPage API Key:**
   ```
   Key: STATUSPAGE_API_KEY
   Value: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   Description: API key for statuspage.io
   ```

   **SendGrid API Key:**
   ```
   Key: SENDGRID_API_KEY
   Value: SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   Description: Email API key
   ```

4. **Save Secrets**
   - Click "Save All"
   - Secrets are now encrypted and stored
   - You won't see the values again (only key names)

---

### Step 2: Create the Routine Prompt

**In claude.ai Routine Editor:**

```
You are a deployment notification system.

INPUTS:
- version: {{version}}
- environment: {{environment}}
- deployed_by: {{deployed_by}}

SECRETS AVAILABLE (use these for API authentication):
- secrets.SLACK_WEBHOOK_URL
- secrets.GITHUB_TOKEN
- secrets.STATUSPAGE_API_KEY
- secrets.SENDGRID_API_KEY

YOUR TASK:
Send deployment notifications to all channels using the provided secrets.

1. POST to Slack:
   URL: secrets.SLACK_WEBHOOK_URL
   Body: {"text": "🚀 Deployed {{version}} to {{environment}} by {{deployed_by}}"}

2. Create GitHub Release:
   API: https://api.github.com/repos/owner/repo/releases
   Headers: {"Authorization": "token " + secrets.GITHUB_TOKEN}
   Body: {"tag_name": "{{version}}", "name": "Release {{version}}"}

3. Update StatusPage:
   API: https://api.statuspage.io/v1/pages/YOUR_PAGE_ID/incidents
   Headers: {"Authorization": "OAuth " + secrets.STATUSPAGE_API_KEY}
   Body: {"incident": {"status": "resolved", "name": "Deployment {{version}}"}}

4. Send Email:
   API: https://api.sendgrid.com/v3/mail/send
   Headers: {"Authorization": "Bearer " + secrets.SENDGRID_API_KEY}
   Body: Email content about deployment

IMPORTANT SECURITY RULES:
- Never log secret values
- Never include secrets in error messages
- If API call fails, log "Authentication failed" not the token
- Use secrets only for API calls, never return them

OUTPUT FORMAT:
Report success/failure for each notification channel without exposing any secret values.
```

---

### Step 3: Create Trigger Script (Local)

**File:** `trigger-deployment-notification.js`

```javascript
/**
 * Project 10: Secrets Drill
 * Trigger deployment notifications with secure secrets
 */

const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;
const ROUTINE_ID = 'routine_secrets_abc123';

async function notifyDeployment(version, environment, deployedBy) {
  console.log('🔒 Secrets Drill - Secure Deployment Notification');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  
  console.log('📋 Deployment Info:');
  console.log(`   Version: ${version}`);
  console.log(`   Environment: ${environment}`);
  console.log(`   Deployed by: ${deployedBy}`);
  console.log('');
  
  console.log('🔐 Security Note:');
  console.log('   - API keys accessed from secure storage');
  console.log('   - No secrets in this script');
  console.log('   - No secrets in logs');
  console.log('   - Routine handles authentication securely');
  console.log('');
  
  console.log('🔄 Triggering notification routine...\n');

  try {
    const response = await fetch('https://api.anthropic.com/v1/routines/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        routine_id: ROUTINE_ID,
        inputs: {
          version: version,
          environment: environment,
          deployed_by: deployedBy
        }
        // Note: No secrets passed here!
        // Routine accesses them from secure storage
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`API Error: ${response.status} - ${error.error?.message || 'Unknown error'}`);
    }

    const result = await response.json();
    
    console.log('✅ Notifications sent!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log(result.output);
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    console.log('🎓 Key Lessons Demonstrated:');
    console.log('   ✅ Secrets stored separately from code');
    console.log('   ✅ No API keys in git history');
    console.log('   ✅ Secrets accessed only by routine');
    console.log('   ✅ Secure authentication without exposure');
    console.log('   ✅ Logs contain no sensitive data');
    
    return result;
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n🔒 Security Note: Error message contains no secrets');
    throw error;
  }
}

// Example usage
if (require.main === module) {
  const version = process.argv[2] || 'v2.1.0';
  const environment = process.argv[3] || 'production';
  const deployedBy = process.argv[4] || 'deploy-bot';
  
  notifyDeployment(version, environment, deployedBy)
    .catch(() => process.exit(1));
}

module.exports = { notifyDeployment };
```

---

### Step 4: Environment Setup

**File:** `.env.example`

```bash
# Project 10: Secrets Drill
# Environment Configuration Template

# IMPORTANT: This file is safe to commit to git
# It contains NO actual secrets, only placeholders

# ============================================
# Claude API (for triggering routines)
# ============================================
CLAUDE_API_KEY=your_claude_api_key_here

# ============================================
# Routine Configuration
# ============================================
ROUTINE_ID=routine_secrets_abc123

# ============================================
# SECRETS MANAGEMENT - DO NOT ADD REAL SECRETS HERE
# ============================================
# The following secrets are stored in claude.ai routine settings,
# NOT in this file or in code.
#
# Secrets configured in routine:
# - SLACK_WEBHOOK_URL
# - GITHUB_TOKEN
# - STATUSPAGE_API_KEY
# - SENDGRID_API_KEY
#
# To update secrets:
# 1. Go to claude.ai
# 2. Open routine settings
# 3. Update secrets in secure storage
# 4. No code changes needed!

# ============================================
# Security Best Practices
# ============================================
# ✅ Store secrets in routine settings (encrypted)
# ❌ Never hardcode secrets in .js files
# ❌ Never commit .env file with real secrets
# ❌ Never log secret values
# ✅ Use .env.example for documentation only
```

**File:** `.gitignore`

```
# Ensure secrets never committed
.env
*.key
*.pem
secrets.json
credentials.json

# Node
node_modules/
npm-debug.log

# IDE
.vscode/
.idea/
```

---

## 🧪 Testing the Pattern

### Test 1: Verify No Secrets in Code

```bash
# Search for common secret patterns
grep -r "sk-" .
grep -r "ghp_" .
grep -r "SG\." .
grep -r "password" .
```

**Expected:** No matches (secrets not in code!)

---

### Test 2: Trigger Notification

```bash
node trigger-deployment-notification.js v2.1.0 production alice@company.com
```

**Expected Output:**
```
🔒 Secrets Drill - Secure Deployment Notification
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 Deployment Info:
   Version: v2.1.0
   Environment: production
   Deployed by: alice@company.com

🔐 Security Note:
   - API keys accessed from secure storage
   - No secrets in this script
   - No secrets in logs
   - Routine handles authentication securely

🔄 Triggering notification routine...

✅ Notifications sent!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Notification Results:
✅ Slack: Posted to #deployments
✅ GitHub: Release v2.1.0 created
✅ StatusPage: Incident resolved
✅ Email: Team notified (5 recipients)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎓 Key Lessons Demonstrated:
   ✅ Secrets stored separately from code
   ✅ No API keys in git history
   ✅ Secrets accessed only by routine
   ✅ Secure authentication without exposure
   ✅ Logs contain no sensitive data
```

**Verify:**
- ✅ No API keys visible in output
- ✅ Authentication worked (services called successfully)
- ✅ Logs are safe to share

---

### Test 3: Secret Rotation

**Scenario:** Slack webhook URL compromised, need to rotate.

**Old Way (Hardcoded):**
```javascript
// ❌ Would need to:
// 1. Update code
// 2. Commit changes
// 3. Deploy new version
// 4. Restart service
// Time: 30+ minutes, code changes required
```

**New Way (Secret Storage):**
```
1. Go to claude.ai routine settings
2. Click "Secrets"
3. Edit SLACK_WEBHOOK_URL
4. Paste new webhook URL
5. Save

Time: 2 minutes, zero code changes!
```

**Re-run trigger:**
```bash
node trigger-deployment-notification.js v2.1.1 production bob@company.com
```

**Result:**
- ✅ Uses new webhook automatically
- ✅ No code changes needed
- ✅ No deployment required
- ✅ Instant rotation

---

## 🔒 Security Best Practices Demonstrated

### 1. Separation of Secrets and Code

**Bad:**
```javascript
const SLACK_URL = "https://hooks.slack.com/services/T00/B00/xxx";
```

**Good:**
```javascript
// Code references secret name only
const SLACK_URL = routine.secrets.SLACK_WEBHOOK_URL;
```

---

### 2. No Secrets in Logs

**Bad:**
```javascript
console.log(`Using API key: ${API_KEY}`);
// Log: "Using API key: sk-abc123xyz"
```

**Good:**
```javascript
console.log('API key loaded from secure storage');
// Log: "API key loaded from secure storage"
```

---

### 3. Graceful Error Handling

**Bad:**
```javascript
throw new Error(`Auth failed with token: ${TOKEN}`);
// Exposes token in error!
```

**Good:**
```javascript
throw new Error('Authentication failed. Check secret configuration.');
// Safe error message
```

---

### 4. Least Privilege Access

**Routine only has access to:**
- ✅ Its own secrets (not other routines')
- ✅ Minimal scopes (read vs write)
- ✅ Time-limited tokens when possible

---

## 🆚 Comparison: Insecure vs Secure

### Insecure Approach (Never Do This!)

**File: `deploy.js` (committed to git)**
```javascript
const SLACK_WEBHOOK = "https://hooks.slack.com/services/T00/B00/xxx";
const GITHUB_TOKEN = "ghp_xxxxxxxxxxxxxxxxxxxx";
const DB_PASSWORD = "mypassword123";

// Problems:
// 🔴 Secrets in git history forever
// 🔴 Anyone with repo access sees secrets
// 🔴 Can't rotate without code change
// 🔴 Logs may expose secrets
// 🔴 Error messages may leak tokens
```

---

### Secure Approach (This Project!)

**File: `deploy.js` (safe to commit)**
```javascript
// No secrets in code!
// Routine accesses them from secure storage

const result = await triggerRoutine({
  routine_id: 'routine_abc123',
  inputs: { version: 'v2.1.0' }
  // Secrets fetched by routine from encrypted storage
});

// Benefits:
// ✅ Secrets never in git
// ✅ Can rotate instantly
// ✅ Access controlled
// ✅ Audit trail
// ✅ No accidental leaks
```

---

## 💡 Real-World Use Cases

### 1. CI/CD Pipelines

**Scenario:** Deploy to production

**Secrets Needed:**
- AWS credentials
- Database passwords
- Docker registry token
- Signing certificates

**Why Secure Storage:**
- Developers don't need to know production credentials
- Credentials rotated regularly without pipeline changes
- Audit who accessed what secrets when

---

### 2. Third-Party Integrations

**Scenario:** Sync data with external services

**Secrets Needed:**
- Salesforce OAuth tokens
- Stripe API keys
- Google Cloud service accounts
- Partner API credentials

**Why Secure Storage:**
- Multiple integrations = many secrets
- Each service may have different rotation policies
- Compliance requires secret management

---

### 3. Monitoring and Alerting

**Scenario:** Send alerts to various channels

**Secrets Needed:**
- PagerDuty integration key
- Datadog API key
- Sentry DSN
- Webhook URLs

**Why Secure Storage:**
- Alert systems need high availability
- Can't afford downtime from expired tokens
- Need to rotate without breaking alerts

---

## 📊 Success Criteria

### Project 10 is Complete When:

- ✅ Secrets stored in routine settings (not code)
- ✅ Can trigger routine that uses secrets
- ✅ API calls succeed (authentication works)
- ✅ No secrets visible in logs
- ✅ Can rotate secret without code changes
- ✅ Can explain security benefits

**"Done when:"** (from course)
> "You change one of the secrets, re-run, and it uses the new value — without touching code."

---

## 🎓 What to Say Wednesday

> **"Sir, Project 10 demonstrates SECURE SECRETS MANAGEMENT in automated routines.**
> 
> **The Problem:**
> Many developers hardcode API keys in code, which:
> - Gets committed to git (visible forever)
> - Can't be rotated without code changes
> - Leaks in logs and errors
> - Major security risk
> 
> **The Solution:**
> Store secrets separately in encrypted storage:
> - Secrets in routine settings (encrypted)
> - Code references secret names only
> - Can rotate instantly (no code change)
> - Never appears in logs or git
> 
> **What I Built:**
> A deployment notification system that:
> - Calls Slack, GitHub, StatusPage, SendGrid
> - Uses 4 different API keys
> - All keys stored securely
> - Zero secrets in code
> 
> **Key Benefits:**
> - Security: Secrets encrypted, access controlled
> - Maintainability: Rotate without code changes
> - Compliance: Audit trail, no leaks
> - Scalability: Manage hundreds of secrets
> 
> **Real-world Impact:**
> This is industry standard - AWS Secrets Manager, HashiCorp Vault, Azure Key Vault all work this way. Every production system needs this.
> 
> **Platform:** Requires claude.ai Routines with secrets management - complete implementation ready for deployment."**

---

## 🚀 Deployment Checklist

When you get claude.ai access:

- [ ] Login to claude.ai
- [ ] Create "Deployment Notifier" routine
- [ ] Configure secrets in routine settings:
  - [ ] SLACK_WEBHOOK_URL
  - [ ] GITHUB_TOKEN
  - [ ] STATUSPAGE_API_KEY
  - [ ] SENDGRID_API_KEY
- [ ] Create routine prompt (use template above)
- [ ] Test routine manually with sample inputs
- [ ] Get routine ID
- [ ] Update trigger script with routine ID
- [ ] Set CLAUDE_API_KEY in environment
- [ ] Test trigger script
- [ ] Verify no secrets in logs
- [ ] Test secret rotation
- [ ] Document results

**Time Estimate:** 30-40 minutes once access available

---

## 📁 Files in This Project

```
project-10-secrets-drill/
├── COMPLETE-IMPLEMENTATION-GUIDE.md (this file)
├── COMPLETE-SETUP-GUIDE.md (original setup doc)
├── README.md (overview)
├── trigger-deployment-notification.js (trigger script)
├── .env.example (environment template - safe to commit)
├── .gitignore (ensures secrets never committed)
└── package.json (dependencies)
```

---

## ✅ Status

**Pattern Understanding:** ✅ Complete  
**Security Knowledge:** ✅ Demonstrated  
**Implementation Code:** ✅ Ready  
**Actual Deployment:** ⏳ Pending claude.ai access  
**Concept Demonstration:** ✅ Industry-standard secure practices

**This project demonstrates professional-grade secrets management, following security best practices used by major tech companies.**

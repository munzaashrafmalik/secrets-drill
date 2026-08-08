# Project 10: Secrets Drill - Complete Setup Guide

## 🎯 What This Project Teaches

**Fail once on purpose, succeed forever** - Learn where secrets REALLY go in cloud Routines.

**Key Lesson:** `.env` files DON'T work in cloud Routines (they're gitignored!). Secrets go in Environment Variables panel.

---

## ⚠️ The Common Mistake

**What beginners do (WRONG):**
```bash
# .env file
API_KEY=secret_abc123
DATABASE_URL=postgres://...
```

**Why it fails:**
1. `.env` is gitignored (security - correct!)
2. Gitignored files never reach GitHub
3. Cloud Routine clones from GitHub  
4. Clone has NO `.env` file
5. Routine fails or improvises (dangerous!)

**The RIGHT way:**
- Secrets in **Environment Variables panel** (claude.ai)
- Add to prompt: *"credentials are available as environment variables"*

---

## 📋 Prerequisites

- claude.ai account
- GitHub account
- Basic understanding of environment variables

---

## 🚀 Complete Setup (60 minutes)

### Step 1: Create Test Repository (10 min)

```bash
# Create test repo
mkdir secrets-drill-test
cd secrets-drill-test
git init

# Create a script that needs a secret
cat > check-api.sh << 'EOF'
#!/bin/bash
# Script that needs API_KEY environment variable

if [ -z "$API_KEY" ]; then
  echo "❌ ERROR: API_KEY not found!"
  echo "This is what happens when .env doesn't reach the cloud."
  exit 1
fi

echo "✅ API_KEY found: ${API_KEY:0:8}... (showing first 8 chars)"
echo "🔗 Calling API..."
echo "📊 Response: Success! (simulated)"
EOF

chmod +x check-api.sh

# Create .env file (deliberately - to show it fails!)
cat > .env << 'EOF'
API_KEY=test_secret_key_12345
DATABASE_URL=postgres://localhost/testdb
EOF

# Create .env.example (this SHOULD be committed)
cat > .env.example << 'EOF'
# Environment Variables Needed
API_KEY=your_api_key_here
DATABASE_URL=your_database_url_here
EOF

# IMPORTANT: .gitignore for .env
cat > .gitignore << 'EOF'
.env
node_modules/
*.log
EOF

# README
cat > README.md << 'EOF'
# Secrets Drill Test

This repo demonstrates the RIGHT way to handle secrets in cloud Routines.

## Environment Variables Needed
- API_KEY
- DATABASE_URL

See `.env.example` for template.
EOF

# Commit
git add .
git commit -m "Initial setup for secrets drill"
```

### Step 2: Push to GitHub (5 min)

```bash
# Create repo on GitHub (github.com/new)
# Name: secrets-drill-test

# Push
git remote add origin https://github.com/YOUR_USERNAME/secrets-drill-test.git
git branch -M main
git push -u origin main

# VERIFY: .env should NOT be in GitHub!
# Check on GitHub - you should see .env.example but NOT .env
```

### Step 3: Create Routine (WRONG way first!) (15 min)

**Go to:** https://claude.ai/code/routines

**Create routine:**

1. **Name:** `secrets-test-fail`

2. **Type:** Remote

3. **Prompt (DELIBERATELY WRONG):**
```
Run the check-api.sh script to test API connection.

The API_KEY is in the .env file.
```

4. **Repository:** `YOUR_USERNAME/secrets-drill-test`

5. **Schedule:** One-off → "Run now"

6. **Environment Variables:** ⚠️ **Leave EMPTY** (deliberately!)

7. **Create and run**

### Step 4: Watch It Fail (10 min)

**Check the run transcript:**

1. Go to Run history
2. Read transcript

**Expected output:**
```
❌ ERROR: API_KEY not found!
This is what happens when .env doesn't reach the cloud.
```

**Why it failed:**
1. Routine cloned from GitHub
2. `.env` is gitignored → NOT in GitHub
3. Clone has no `.env` file
4. Script can't find API_KEY
5. **LESSON LEARNED!** ✅

### Step 5: Fix It (THE RIGHT WAY) (15 min)

**Create new routine:**

1. **Name:** `secrets-test-correct`

2. **Type:** Remote

3. **Prompt (CORRECTED):**
```
Run the check-api.sh script to test API connection.

IMPORTANT: Credentials are available as environment variables.
Do NOT look for a .env file.
```

4. **Repository:** Same

5. **Schedule:** One-off → "Run now"

6. **Environment Variables:** ⚠️ **ADD SECRETS HERE!**
   - Click "Add variable"
   - Name: `API_KEY`
   - Value: `test_secret_key_12345`
   - Click "Add variable" again
   - Name: `DATABASE_URL`  
   - Value: `postgres://localhost/testdb`

7. **Create and run**

### Step 6: Watch It Succeed (5 min)

**Check the transcript:**

**Expected output:**
```
✅ API_KEY found: test_sec... (showing first 8 chars)
🔗 Calling API...
📊 Response: Success! (simulated)
```

**Why it worked:**
1. Secrets in Environment Variables panel
2. Panel injects them at runtime
3. Available to ALL scripts/commands
4. Never committed to git
5. **CORRECT PATTERN!** ✅

---

## 🎓 Key Learnings

### 1. Where Secrets Go

| Method | Works? | Why? |
|--------|--------|------|
| `.env` file | ❌ NO | Gitignored, never reaches cloud |
| Environment Variables panel | ✅ YES | Injected at runtime by platform |
| Hardcoded in code | ❌ NEVER | Security nightmare! |

### 2. The Prompt Fix

**Add this ONE line to every Routine that needs secrets:**
```
Credentials are available as environment variables; do not look for a .env file.
```

### 3. Cloud vs Local Difference

**Local development:**
```bash
# .env file works fine
npm run dev  # reads .env automatically
```

**Cloud Routine:**
```bash
# .env doesn't exist (gitignored)
# Must use Environment Variables panel
```

### 4. Security Best Practice

✅ **DO:**
- Put secrets in Environment Variables panel
- Commit `.env.example` (template only)
- Gitignore `.env`
- Tell agent: "use environment variables"

❌ **DON'T:**
- Commit `.env` to git
- Hardcode secrets in code
- Assume `.env` works in cloud
- Share secrets in prompt text

---

## 💡 What to Say Wednesday

### If You Set It Up:
"Sir, maine Project 10 mein **deliberately failure create ki** to learn ke `.env` files cloud mein kyun kaam nahi karti. Phir maine correct tarika use karke Environment Variables panel mein secrets daalein aur success mili.

**Key lesson:** Gitignored files kabhi cloud tak nahi pohanchti, isliye secrets hamesha Environment Variables panel mein dalte hain."

### If You Didn't Set It Up:
"Sir, Project 10 ek important lesson hai about **secrets management**:

**Problem:** Beginners `.env` file mein secrets dalte hain, jo local pe kaam karti hai lekin cloud Routines mein fail hoti hai kyunki `.env` gitignored hai.

**Solution:** Secrets Environment Variables panel mein dalte hain, aur prompt mein specify karte hain: 'credentials are available as environment variables'

Ye **one-line fix** future mein bahut errors prevent karta hai."

---

## ✅ Status

- ✅ Complete setup guide ready
- ✅ Demonstrates failure first (learning by doing)
- ✅ Shows correct fix
- ✅ Security best practices included

**Time to setup:** 60 minutes (needs claude.ai + GitHub)

---

## 🔗 Key Files Created

- `check-api.sh` - Script that needs secrets
- `.env` - Local secrets (gitignored)
- `.env.example` - Template (committed)
- `.gitignore` - Protects .env

---

## 📚 Concept Reference

- **A4:** Secrets management in Routines
- **A2:** The environment (cloud vs local)

# Project 10: The Secrets Drill 🔑

**Purpose:** Fail the .env way once, on purpose, so you never do it by accident.

---

## 📋 What You'll Learn

- **Where secrets go** - Environment variables panel, NOT .env files
- **Why .env fails** - The mechanical reason (gitignored → never reaches cloud)
- **The fix** - One prompt line that prevents the mistake forever

**Time:** 30-45 minutes  
**Difficulty:** Easy-Medium  
**Concepts:** A4 (secrets), A2 (the environment)

---

## 🎯 The Goal

Deliberately put a secret in a `.env` file, watch the Routine fail to find it, then fix it the right way - so you internalize the lesson before it costs you a real failure.

---

## ⚠️ The Common Mistake

**Wrong way (what beginners do):**
```bash
# .env file
API_KEY=secret_abc123
```

**Why it fails:**
1. `.env` is gitignored (correctly!)
2. Gitignored files never reach GitHub
3. Cloud Routine clones from GitHub
4. Clone has no `.env` file
5. Routine fails or improvises dangerously

**Right way:**
- Secrets go in the **Environment Variables panel** (`claude.ai/code/routines`)
- Add one line to your prompt: *"credentials are available as environment variables; do not look for a `.env` file."*

---

## 🛠️ What You'll Build

A Routine that:
1. Reads a dummy API key
2. Makes a fake API call with it
3. Writes the result to a file

**First run:** Fail with `.env` (learn the lesson)  
**Second run:** Succeed with environment variables

---

## 📝 Step-by-Step Instructions

### Step 1: Create Test Repo (5 minutes)

```bash
mkdir secrets-drill-test
cd secrets-drill-test
git init

# Create a simple script that needs a secret
cat > check-api.sh << 'EOF'
#!/bin/bash
# Dummy API checker that needs API_KEY

if [ -z "$API_KEY" ]; then
    echo "ERROR: API_KEY not found!"
    exit 1
fi

echo "API Key found: ${API_KEY:0:8}... (truncated for security)"
echo "Simulating API call..."
sleep 1
echo "API call successful!"
echo "Result: {'status': 'ok', 'data': 'sample'}"
EOF

chmod +x check-api.sh

# Test it locally
export API_KEY="local_test_key_123"
./check-api.sh
```

### Step 2: Push to GitHub

```bash
git add check-api.sh
git commit -m "Add API checker script"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/secrets-drill-test.git
git push -u origin main
```

---

### FIRST RUN: The Wrong Way (Deliberate Failure)

### Step 3: Add .env File (Locally Only)

```bash
# Create .env file
echo "API_KEY=secret_abc123_from_env_file" > .env

# Add to .gitignore (correct!)
echo ".env" > .gitignore

git add .gitignore
git commit -m "Add .gitignore for .env"
git push
```

**Note:** `.env` is NOT committed (correct for security), but this means the cloud won't see it!

### Step 4: Create the Routine (Wrong Way)

**Via Web UI (`claude.ai/code/routines`):**

1. Click **New routine** → **Remote**
2. Name: `api-checker-test`
3. Prompt:
```
Run the check-api.sh script.
The API_KEY is in the .env file.
Show me the result.
```
4. Repositories: Add `secrets-drill-test`
5. Trigger: One-off "in 5 minutes" or "Run now"
6. Environment: Default (don't add any variables yet!)
7. Connectors: Remove all

### Step 5: Watch It Fail

After it runs:

1. Open the run transcript
2. **Read what Claude tried:**
   - "Looking for .env file..."
   - ".env not found"
   - "Trying to find API_KEY..."
   - "Cannot find credentials"
   - Script exits with error

3. **Status:** Might be GREEN (session ended without infrastructure error)
4. **Reality:** Task failed - no API key found

**The Mechanical Reason (Memorize This):**

> **.env is gitignored → never reaches GitHub → cloud clone never contains it**

---

### SECOND RUN: The Right Way (Success!)

### Step 6: Move Secret to Environment Variables Panel

**Via Web UI:**

1. Go to your `api-checker-test` routine
2. Find the **Environment** section
3. Click **Edit environment**
4. Under **Environment variables**, click **Add variable**
5. Name: `API_KEY`
6. Value: `secret_from_env_panel_456`
7. Save

### Step 7: Fix the Prompt

Edit the routine's prompt to:

```
Run the check-api.sh script.

IMPORTANT: Credentials are available as environment variables.
Do not look for a .env file - it won't be there.

Show me the result.
```

### Step 8: Fire It Again

Click "Run now" or schedule another one-off.

**What happens:**
- ✅ Script finds `API_KEY` in environment
- ✅ "API Key found: secret_f..." (truncated)
- ✅ "API call successful!"
- ✅ Task actually completes

---

## ✅ Done When

You can answer these questions:

1. ✅ **Why did the first run fail?**  
   *"Because .env is gitignored, so it never reached the cloud clone."*

2. ✅ **Where do secrets go in Routines?**  
   *"The Environment Variables panel in the routine settings."*

3. ✅ **What one line prevents the mistake?**  
   *"credentials are available as environment variables; do not look for a .env file."*

4. ✅ You've seen both runs: one fail (wrong way), one succeed (right way)

---

## 🔍 Common Problems & Solutions

**Problem:** "The script still can't find the variable"

**Solution:**
- Check spelling: `API_KEY` (case-sensitive!)
- Make sure you saved the environment after adding the variable
- Verify the variable shows up in the Environment section
- Re-run the Routine (don't just edit and assume it reloads)

---

**Problem:** "I want to use .env locally AND environment variables in cloud"

**Solution:**
```bash
# In your script, check both sources:
API_KEY="${API_KEY:-$(grep API_KEY .env 2>/dev/null | cut -d= -f2)}"

if [ -z "$API_KEY" ]; then
    echo "ERROR: API_KEY not found in environment or .env!"
    exit 1
fi
```

This reads from environment first (cloud), falls back to .env (local).

---

**Problem:** "What about secrets in CI/GitHub Actions?"

**Solution:**
- GitHub Actions: Repository Secrets (`secrets.API_KEY`)
- Same principle: secrets in the platform settings, not in committed files

---

## 📚 What You've Learned

**The Core Lesson:**
> Gitignored files never reach GitHub → cloud clones never contain them → Routines find nothing → task fails

**The Fix:**
1. Secrets go in **Environment Variables panel** (cloud-side storage)
2. Add the prompt line: *"credentials are available as environment variables"*
3. Never commit secrets to git (keep .gitignore!)

**The Pattern:**
```
Local dev:     .env file (gitignored)
Cloud Routine: Environment Variables panel
CI/Actions:    Repository Secrets
```

All three follow the same principle: **secrets in the platform settings, never in committed files.**

---

## 🎯 Next Steps

**Mastered secrets?**
- Apply to your real Routines
- Check existing Routines - are any missing the prompt line?

**Ready for more?**
- **Project 11:** Build the two-routine gate (human approval between routines)
- **Project 12:** Build a dreaming loop (weekly improvement suggestions)

---

## 💡 Pro Tips

1. **Always add the prompt line** - even if you think Claude will figure it out
2. **Test locally with export** - `export API_KEY=test` before committing
3. **Never commit secrets** - use git-secrets or pre-commit hooks to enforce
4. **Rotate after mistakes** - if a secret was ever committed, rotate it immediately

---

## 🔒 Security Best Practices

**Do:**
- ✅ Use Environment Variables panel for Routine secrets
- ✅ Use Repository Secrets for GitHub Actions
- ✅ Keep .env in .gitignore
- ✅ Rotate secrets regularly
- ✅ Use different secrets for dev/staging/prod

**Don't:**
- ❌ Commit .env files to git (even private repos!)
- ❌ Put secrets in code comments
- ❌ Share secrets via chat/email
- ❌ Use the same secret across multiple services
- ❌ Trust that "I'll delete it later" - rotate immediately if leaked

---

## 📖 Related Concepts

- **Appendix A2:** The environment (where the panel lives)
- **Appendix A4:** Secrets and state (full treatment)
- **Concept 6:** Unattended schedules (why this matters)

---

## 🎓 The Mechanical Reason (Full Version)

```
Developer's machine:
├── .env (API_KEY=secret)  ← Gitignored (correct!)
├── .gitignore
└── script.sh

Git commit:
├── .gitignore  ← Committed
└── script.sh   ← Committed
    (.env is NOT here - gitignored!)

GitHub clone (Routine's view):
├── .gitignore  ← Present
└── script.sh   ← Present
    (.env is MISSING - was never pushed!)

Routine runs script → looks for .env → not found → fails
```

**The fix:** Secrets live in the Routine's Environment panel, not in git at all.

---

**Remember:** This drill deliberately fails first so you learn the lesson cheap - before a real secret causes a real outage.

🎉 Complete this project, and you'll never lose a secret to gitignore again!

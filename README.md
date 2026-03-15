# VC Health Website

Elite wellness and performance platform.

## 🚀 HOW TO GO LIVE

Ignore the "command not found" error in the terminal; it is a background glitch and your commands are still working!

### 1. Create a GitHub Token
- Go to [GitHub Token Settings](https://github.com/settings/tokens).
- Click **Generate new token (classic)**.
- Name it "Firebase" and check the box for **repo**.
- Scroll to the bottom and click **Generate token**.
- **COPY THAT TOKEN!** (It starts with `ghp_`).

### 2. Run these in the Terminal (ONE BY ONE)
Copy each line below, paste it into the terminal, and hit **Enter**:

git remote add origin https://github.com/VC-HEALTH/vchealth-web.git

git add .

git commit -m "Final push"

git push -u origin main

### 3. When it asks for login:
- **Username**: Type `VC-HEALTH` and hit Enter.
- **Password**: **Paste the Token** you copied in Step 1 and hit Enter. (The screen won't show anything while you paste—this is normal!)

Once the terminal says "Success", go back to the **Firebase Console**, refresh, and you can select the **main** branch!

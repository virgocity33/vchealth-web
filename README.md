# VC Health Website

Elite wellness and performance platform.

## 🚀 HOW TO GO LIVE (For Beginners)

If you see "command not found", don't worry! Just keep going. Follow these steps exactly:

### 1. Create a GitHub Token (The "Special Password")
- Go to [GitHub Token Settings](https://github.com/settings/tokens).
- Click **Generate new token (classic)**.
- Name it "Firebase" and check the box for **repo**.
- Scroll to the bottom and click **Generate token**.
- **COPY THAT TOKEN!** (It starts with `ghp_`). You will need it in Step 2.

### 2. Run these in the Terminal (ONE BY ONE)
Copy each line below, paste it into the terminal, and hit **Enter**:

1. `git remote remove origin`
2. `git remote add origin https://github.com/VC-HEALTH/vchealth-web.git`
3. `git add .`
4. `git commit -m "Final push"`
5. `git push -u origin main`

### 3. When it asks for login:
- **Username**: Type `VC-HEALTH` and hit Enter.
- **Password**: **Paste the Token** you copied earlier and hit Enter. (The screen won't show anything while you paste—this is normal!)

## Finalizing Setup
Once the terminal says "Success", go back to the **Firebase Console**, refresh, and select the **main** branch to finish your website!

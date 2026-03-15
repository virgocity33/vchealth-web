# VC Health Website

Elite wellness and performance platform.

## 🚀 HOW TO GO LIVE

**IMPORTANT:** Ignore the "command not found" error that appears after every line in the terminal. It is a background glitch in the terminal window and DOES NOT mean your commands failed.

### 1. Create a GitHub Token (CRITICAL STEP)
If you don't use a token, you will get a "Repository not found" error.
- Go to [GitHub Token Settings](https://github.com/settings/tokens/new).
- Name it "Firebase" and check the **repo** box.
- Click **Generate token** at the bottom.
- **COPY THE TOKEN!** It starts with `ghp_`. (You won't see it again).

### 2. Connect and Push (ONE BY ONE)
Copy each line below, paste it into the terminal, and hit **Enter**:

git remote remove origin

git remote add origin https://VC-HEALTH@github.com/VC-HEALTH/vchealth-web.git

git add .

git commit -m "Final push"

git push -u origin main

### 3. When prompted:
- **Username**: Type `VC-HEALTH` and hit Enter.
- **Password**: **PASTE THE TOKEN** (starts with `ghp_`) and hit Enter. 
  *(Note: The terminal will not show any characters while you paste. This is normal! Just paste once and hit Enter.)*

Once it says "Done" or "Branch main set up to track", go back to the **Firebase Console**, refresh, and you can select the **main** branch!

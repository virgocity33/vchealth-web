# VC Health - Deployment Instructions

Follow these exact steps to get your site live. If you see `bash: __vsc_prompt_cmd_original: command not found`, **ignore it**—it is a system glitch and your commands are working.

## 🚀 STEP 1: THE "NUCLEAR OPTION" (Fixes Not Found Error)

If you are getting "Repository not found," run these three commands one by one.

1. **Clean the link**:
   `git remote remove origin`

2. **Add the link WITH your token** (Replace `YOUR_TOKEN` with your GitHub token):
   `git remote add origin https://YOUR_TOKEN@github.com/VC-HEALTH/vchealth-web.git`

3. **Final Push**:
   `git push -u origin main`

---

## 🛠 STEP 2: ACTIVATE IN FIREBASE

Once the terminal says "Success" or "Everything up-to-date":

1. Go to your **Firebase Console**.
2. **Refresh the page**.
3. You will now see your repository and can select the **main** branch.
4. Click **Next** or **Deploy**.

## 🛠 STEP 3: CONNECT DATABASE

Once the site is building:
1. Go to **Project Settings** (Gear Icon) in Firebase.
2. Find your **Web App Config**.
3. Update `src/firebase/config.ts` with your keys.
4. Save and run these to update:
   - `git add .`
   - `git commit -m "Update config"`
   - `git push`
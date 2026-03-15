# VC Health Website

Elite wellness and performance platform.

## How to push to GitHub (For Beginners)

If you are seeing "command not found", make sure you are NOT copying the backticks (```). Only copy the text of the commands.

1. **Create a GitHub Token**:
   - Go to [GitHub Settings > Developer Settings > Personal Access Tokens (classic)](https://github.com/settings/tokens).
   - Click "Generate new token (classic)".
   - Give it a name (e.g., "Firebase Studio") and check the box for **repo**.
   - Copy the token immediately! (You won't see it again).

2. **Run these commands in the terminal ONE BY ONE**:
   - Type `git add .` and press Enter.
   - Type `git commit -m "Deployment commit"` and press Enter.
   - Type `git push -u origin main` and press Enter.

3. **When prompted for Username**: Type your GitHub username (`VC-HEALTH`).
4. **When prompted for Password**: **Paste the Token** you copied in Step 1. (Note: The terminal won't show the characters while you paste, this is normal).

## Finalizing Setup

Once pushed successfully, go to the Firebase Console and select this repository in the **App Hosting** setup!
# Labpur Connect — Legal Website

Public static website hosting the approved legal documents for the **Labpur Connect** mobile application (`com.souvikmondal.labpurconnect`).

> **Repository Separation:** The main `LabpurConnect` application repository must remain **private**. This repository contains only public static HTML/CSS legal pages — no source code, `.env` files, database migrations, credentials, or secrets.

## Files

- `index.html` — Landing page linking to all legal documents
- `privacy-policy.html` — Privacy Policy
- `terms-of-use.html` — Terms of Use
- `account-deletion.html` — Account Deletion instructions (active in-app deletion flow and manual email request option)
- `styles.css` — Shared responsive stylesheet (supports light and dark system appearance)
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Deploy with GitHub Pages

1. Create a new **public** GitHub repository (for example, `LabpurConnect-Legal`).
2. Add the remote and push this local repository:
   ```bash
   cd ~/Desktop/LabpurConnect-Legal
   git remote add origin https://github.com/<YOUR_USERNAME>/LabpurConnect-Legal.git
   git branch -M main
   git push -u origin main
   ```
3. In the GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish. Your URLs will be:
   - Landing Page: `https://<YOUR_USERNAME>.github.io/LabpurConnect-Legal/`
   - Privacy Policy: `https://<YOUR_USERNAME>.github.io/LabpurConnect-Legal/privacy-policy.html`
   - Terms of Use: `https://<YOUR_USERNAME>.github.io/LabpurConnect-Legal/terms-of-use.html`
   - Account Deletion: `https://<YOUR_USERNAME>.github.io/LabpurConnect-Legal/account-deletion.html`

## Post-Deployment Checklist

- Verify all three HTTPS URLs open cleanly on mobile and desktop.
- Replace `[ACCOUNT_DELETION_URL_PLACEHOLDER]` inside the private app's `frontend/constants/legalContent.ts` and `docs/legal/privacy-policy.html` with the live Account Deletion URL.
- Enter the live Privacy Policy URL and Account Deletion URL in Google Play Console.
- In-app account deletion is active in Production (`delete-account` Edge Function deployed and verified). Keep `account-deletion.html`, `privacy-policy.html`, and `index.html` aligned with the live backend behavior.

## Contact

- Email: `labpurconnect@gmail.com`
- Postal Address: `Chhotogoga, Labpur, Birbhum, West Bengal, India - 731303`

# Deploy piyush.earth

This is a static website: there is no build command, backend, or paid hosting requirement. Publish the contents of this folder as-is. GitHub Pages is the recommended option below.

## Preview locally

1. Open PowerShell.
2. Run:

   ```powershell
   cd <path-to-this-repository>
   python -m http.server 4173
   ```

3. Visit `http://localhost:4173/`. Keep the PowerShell window open while previewing.

## Publish with GitHub Pages

### 1. Create a GitHub repository

1. Sign in at [github.com](https://github.com/).
2. Select **New repository**.
3. Name it `piyush-earth`, choose **Public** if you want to use GitHub Pages on a free plan, and create it. Leave **Add a README file** unchecked so the new repository starts empty.

### 2. Upload this website from PowerShell

1. Install Git for Windows if `git --version` is not recognized.
2. Open PowerShell and run these commands, replacing `<YOUR-GITHUB-USERNAME>` with your account name:

   ```powershell
   cd <path-to-this-repository>
   git init
   git add .
   git commit -m "Publish piyush.earth"
   git branch -M main
   git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/piyush-earth.git
   git push -u origin main
   ```

3. If Git asks, configure your name and email with the values you want shown on your commits, then rerun the `git commit` command:

   ```powershell
   git config --global user.name "Your Name"
   ```

### 3. Turn on GitHub Pages

1. Open the repository on GitHub and select **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then select **Save**.
5. Wait for the Pages deployment to finish. Open the URL shown in the Pages settings; it usually looks like `https://<YOUR-GITHUB-USERNAME>.github.io/piyush-earth/`.
6. Test the home page, a few experiments, and the Achievements page on both phone and desktop.

To publish later changes, run `git add .`, `git commit -m "Describe your changes"`, and `git push` from the project folder.

## Connect piyush.earth (optional)

1. In **Settings → Pages**, enter `piyush.earth` as the custom domain and save it.
2. At the company managing the domain's DNS, add the records GitHub Pages currently lists for the custom domain. DNS changes may take time to propagate.
3. Once GitHub verifies the domain, enable **Enforce HTTPS** in the Pages settings.

Follow the DNS record values displayed by GitHub rather than copying values from an old guide.

## Offline support and troubleshooting

The site saves progress in the visitor's browser; it does not use accounts or a server-side database. The service worker requires HTTPS in production; GitHub Pages provides HTTPS.

If a page still shows old content after deployment, wait briefly, then hard-refresh it or clear that site's cached data/service worker and reload. If a local preview shows `ERR_CONNECTION_REFUSED`, start the local server using the steps above. No second application server is needed.

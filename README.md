# SomaList.com

Open index.html locally to try the starter directory. Saved hearts stay in the current browser. Listings are manually sourced leads from [SuuqLinks](https://www.suuqlinks.com/directory), with an individual source link on each card. Confirm ownership, halal offerings where applicable, phone and location before launch. Google Maps links open searches. There is no automatic Google scraping or scheduled refresh of business details.

## Admin dashboard and submissions

1. At https://sheets.new create a blank spreadsheet named SomaList Admin. Keep sharing restricted. Bookmark this as your admin site. Only trusted editors should have access.
2. Select Extensions → Apps Script. Replace the sample code with the full contents of setup/GoogleAdmin.gs. Save, select setup from the function menu, click Run once and authorize your own script. Return to Sheets and reload.
3. In Directory, review the ten starter entries. Check Approved in column G for each listing you want public. An empty approved list intentionally shows zero results. Keep columns A–G in order. Use plain text for public information. Only HTTPS links are displayed.
4. Open Links → Edit form. Check that the form is published and anyone with the link can respond. Keep response summaries disabled. Copy the Public form URL from Links into form in config.js.
5. In Apps Script select Deploy → New deployment → Web app. Execute as yourself. Set access to Anyone (including anonymous visitors). Deploy and copy the URL ending in /exec into feed in config.js. Keep both URLs quoted. These are public links. Never put passwords, spreadsheet edit links or tokens in the site. If your organization restricts anonymous web apps, use an account permitting public deployments or maintain listings.js manually.
6. Open the /exec URL in a signed-out browser. Check that only approved entries appear. Test the form signed out. Responses go to a separate responses tab. Review each submission, check for duplicates and verify business details using Google Search and the owner’s public site. Copy only the six business fields B–G (skip Timestamp) using Paste special → Values only into an empty Directory row A–F. Check G to approve. For corrections edit the existing row. Uncheck G to withdraw. Never publish the spreadsheet itself.
7. Reload the website to fetch updates. If the feed fails, the site shows listings.js with a warning. To prevent withdrawn listings from reappearing, set listings.js to "const starter = [];" before launching with the feed. Changes to Sheet data require no redeployment. Script code changes require deploying a new version.

## GitHub Pages

1. Create a GitHub repository named somalist. Upload index.html, style.css, sky.svg, app.js, config.js and listings.js directly to the root of main. Keep setup and these instructions locally. Commit changes.
2. Under Settings → Pages select Deploy from a branch, main and /(root). Save. Visit the Pages URL shown after deployment. Test Add business, a city filter and one approved listing.
3. If you own SomaList.com, verify the domain in GitHub first, then enter somalist.com under Pages → Custom domain. Configure your domain provider using [GitHub’s DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Enable Enforce HTTPS once available.
4. Without Google setup, edit listings.js in GitHub following the same six-field array format. The submission button displays a setup notice until form is configured.

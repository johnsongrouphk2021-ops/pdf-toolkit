# Browser PDF Toolkit

1. Upload the extracted files to the root of a GitHub repository.
2. In Vercel, add a new project and import that repository.
3. Keep the Root Directory at the repository root. No environment variables are needed. Deploy.

`vercel.json` sets Other, `npm install`, `npm run build`, and `dist`. The build copies the browser libraries and matching PDF.js worker into the static site. Runtime assets come from your Vercel site. There is no PDF upload endpoint. Do not commit any private PDFs to GitHub.

After deployment, try a sample PDF. In browser DevTools, open Network, wait for the app to load, then select and export the sample. The app should not send the document in a network request. Vercel still serves the page and its assets.

Redaction is applied on export. Any export with marked redactions is rebuilt as page images. Transparent boxes are annotations, not redaction. Always inspect the downloaded result.

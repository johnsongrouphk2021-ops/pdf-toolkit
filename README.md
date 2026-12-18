# Browser PDF Toolkit

1. Upload the extracted files to the root of a GitHub repository.
2. In Vercel, add a new project and import that repository.
3. Keep the Root Directory at the repository root. No environment variables are needed. Deploy.

`vercel.json` sets Other, `npm install`, `npm run build`, and `dist`. The build copies the browser libraries and matching PDF.js worker into the static site. Runtime assets come from your Vercel site. There is no PDF upload endpoint. Do not commit any private PDFs to GitHub.

After deployment, try a sample PDF. In browser DevTools, open Network, wait for the app to load, then select and export the sample. The app should not send the document in a network request. Vercel still serves the page and its assets.

Redaction is applied on export. Any export with marked redactions is rebuilt as page images. Transparent boxes are annotations, not redaction. Always inspect the downloaded result.

## Revised controls
Use Add PDFs and Remove PDF to manage source files. The left rail adds or selects overlays; drag an overlay or use its eight handles. The Edit panel formats added text, and right-click opens its action menu. Original PDF text and tables are not editable as objects. For normal interactive text fields, hover for Type text here and click to open the form editor. Fill the built-in fields before adding page marks. Browser clipboard permission may be needed; formatted clipboard data is kept within the editor. Links are included in ordinary PDF downloads, but not exports with redactions or JPG/PNG exports. DFKai-SB uses an installed font when available.

## Version 3
Use Add Text: type first, click the page, then use Step 2 to format selected text. Save format for new text stores style values only in this browser (not the document text). Move or resize text boxes without changing their font size; when a box is too small, text wraps or is clipped. Number Pages supports six positions, font size and edge spacing. Page numbers are applied to all current pages.

The left menu now includes an illustrated Tool Guide. It opens inside the editor without clearing the current workspace.

Under Text Box Style, turn on Solid fill or Show border and choose each color separately. The colors are included in downloads and can be saved as part of the text format. A solid text-box background is not a redaction.

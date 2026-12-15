# Rajasthan BCI Seat Finder

Standalone, zero-dependency static web app for searching and filtering the Rajasthan Basic Computer Instructor (`RajKaj Ref No. 22397996`, `Page 5 of 26`) district and category-wise post roster (`2,736` total posts across `37` districts).

## Files
- `index.html` - Multi-filter explorer UI (works directly via `file://` or GitHub Pages)
- `roster.css` - Responsive styles and sticky matrix table layout
- `roster.js` - Embedded verified dataset, filter engine, eligibility calculator, and CSV/JSON export
- `data/bci_roster.json` - Structured JSON dataset

## Run Locally
Double-click `index.html`, or run a local server inside this folder:
```powershell
cd d:\CODE\BCI\bci-seat-finder
python -m http.server 8081 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8081/`.

## Host on GitHub Pages
Push the contents of this folder to a GitHub repository named `bci-seat-finder` and enable **Settings -> Pages -> Deploy from a branch (`main` / `/ (root)`)**.

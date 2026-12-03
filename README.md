# Personal Portfolio &mdash; Resume &amp; Bio-Data Website

A modern, responsive, multi-page personal **Portfolio, Resume, and Bio-Data** website built with **HTML5, CSS3, JavaScript, and jQuery** for academic assignment presentation.

## Project Structure

```text
portfolio/
│
├── index.html          # Home / Landing Page
├── resume.html         # Corporate-style Resume Page
├── biodata.html        # Formal Personal Bio-Data Page
├── css/
│   └── style.css       # Shared Dark Navy, White & Subtle Blue Theme + Print Styles
├── js/
│   └── script.js       # jQuery & JavaScript Interactive Features
├── images/
│   ├── profile.jpg           # Profile Photograph Placeholder
│   └── cert-placeholder.jpg  # Certificate Gallery Placeholder Image
└── README.md           # Documentation & ByetHost Deployment Guide
```

## Key Features

- **Three Dedicated Pages:** Seamless navigation across `index.html`, `resume.html`, and `biodata.html` with active page indicators.
- **Responsive Design:** Adapts cleanly to mobile phones, tablets, and desktop monitors, including a jQuery-animated mobile navigation drawer.
- **jQuery & JavaScript Interactivity (`js/script.js`):**
  - Scroll-triggered section reveal animations (`.reveal`)
  - Animated technical skill progress bars on `resume.html`
  - Interactive jQuery skill category filter pills (`All`, `Programming Languages`, `Web Technologies`, `Databases`, `Dev Tools & Core CS`)
  - Smooth scrolling for anchor links and a floating Back-to-Top button
  - One-click **Print / Download PDF** (`window.print()`) with dedicated `@media print` styling
  - One-click Clipboard copy for email/phone with an animated toast notification
- **Form-Free Contact Links:** Direct `mailto:` and `tel:` links across all pages without requiring backend mail servers.

## Customizing Your Personal Information

All sample information across `index.html`, `resume.html`, and `biodata.html` is clearly marked with `<!-- EDITABLE: ... -->` HTML comments.

1. **Profile Photo:** Replace `images/profile.jpg` with your own square or portrait photograph (keep the filename `profile.jpg` or update the `src` attributes).
2. **Name, Title & Contact Info:** Search for `EDITABLE:` in `index.html`, `resume.html`, and `biodata.html` to update your full name, email (`mailto:`), phone (`tel:`), location, LinkedIn, and GitHub links.
3. **Certificate Gallery (`resume.html`):** Save your certificate images inside `images/` (e.g., `images/certificate-1.jpg`), update the `<img src="...">` path on each of the 4 certificate cards, and replace `[Certificate Title]`, `[Organization Name]`, and `[Month Year]`.
4. **Academic & Technical Details:** Update any remaining `EDITABLE:` fields such as projects, internships, languages, date/place, and signature placeholder.

## Running Locally

1. Open the `portfolio` folder on your computer.
2. Double-click **`index.html`** to open it in any modern web browser (Chrome, Edge, Firefox, or Safari).
3. Use the top navigation bar or hero buttons to move between **Home**, **Resume**, and **Bio-data**.

---

## Hosting on ByetHost Using the `htdocs` Folder

ByetHost serves all public website files from the **`htdocs`** directory on your hosting account. Follow either method below to publish your site:

### Method 1: Using ByetHost VistaPanel File Manager (Easiest)

1. **Log in to ByetHost VistaPanel:**
   - Sign in to your ByetHost account and open the **Control Panel (VistaPanel)**.
2. **Open Online File Manager:**
   - Under the **Files** section, click **Online File Manager** (Monsta FTP).
3. **Navigate into `htdocs`:**
   - Double-click the **`htdocs`** folder in the root directory.
   - *(Optional)* Delete the default `index2.html` placeholder file inside `htdocs` if present, so your site loads cleanly.
4. **Upload Your Project Files:**
   - **Important:** Upload the **contents inside** `portfolio/` directly into `htdocs/` — do **not** upload an outer `portfolio/` folder into `htdocs/`, otherwise your site URL would require `/portfolio/` at the end.
   - Inside `htdocs/`, you should see:
     - `htdocs/index.html`
     - `htdocs/resume.html`
     - `htdocs/biodata.html`
     - `htdocs/css/style.css`
     - `htdocs/js/script.js`
     - `htdocs/images/profile.jpg`
   - Tip: You can compress the contents of `portfolio/` into a `.zip` file, click **Upload -> Upload and Unzip Archive** inside `htdocs/`, and confirm all files sit directly under `htdocs/`.
5. **Test Your Live Website:**
   - Open your ByetHost subdomain (for example, `http://yourname.byethostXX.com/`) in a browser.
   - Verify that `index.html`, `resume.html`, `biodata.html`, styling, jQuery animations, and `images/profile.jpg` all load properly.

### Method 2: Using an FTP Client (FileZilla)

1. In VistaPanel, note your **FTP Hostname** (e.g., `ftpupload.net`), **FTP Username**, and **FTP Password**.
2. Open **FileZilla**, connect using those credentials on Port `21`.
3. On the right pane (Remote Site), open the **`/htdocs`** directory.
4. On the left pane (Local Site), open your **`portfolio`** folder, select all files and subfolders (`index.html`, `resume.html`, `biodata.html`, `css`, `js`, `images`), and drag them into **`/htdocs`**.
5. Wait for the transfer queue to finish, then visit your ByetHost domain in a browser.

### Common ByetHost Pitfalls to Avoid

- **Case-sensitive paths:** Linux servers used by ByetHost are case-sensitive. Keep folder and file names lowercase (`css/style.css`, `js/script.js`, `images/profile.jpg`) exactly as referenced in the HTML.
- **Missing `index.html` in `htdocs`:** Make sure `index.html` is directly inside `htdocs/`, not `htdocs/portfolio/index.html`.
- **Browser caching:** If updates don't appear immediately after re-uploading CSS or JS, do a hard refresh (`Ctrl + F5` on Windows or `Cmd + Shift + R` on Mac).

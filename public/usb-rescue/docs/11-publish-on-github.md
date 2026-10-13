# 11 — Publish this repository on GitHub

## Checklist before public release

- [ ] Pick a repository name such as `usb-write-protection-recovery`.
- [ ] Replace generic copyright line in `LICENSE` with the correct author/contributors (optional; preserve existing contributors' rights if applicable).
- [ ] Read each potentially destructive command; verify warning boxes and placeholders.
- [ ] Verify external links; do not promise a currently free or safe download unless checked.
- [ ] **Do not add third-party tool executables without written redistribution permission.**
- [ ] Check files for personal names, serials, screenshots and private documents.
- [ ] Check `.gitignore`; do not override it to include `.exe`/`.bin` simply for convenience.
- [ ] Perform the validation commands below on your local machine.

## Publish using git

Install Git first. In your terminal from the **extracted repository folder**:

```bash
git init
git add .
git status
git commit -m "Add cross-platform USB write-protection recovery guide"
git branch -M main
```

On GitHub, create a new **empty public** repository named `usb-write-protection-recovery` (do not add a second README/license during creation). Then follow GitHub's displayed remote URL using **your actual account and repository**:

```bash
git remote add origin https://github.com/YOUR-USERNAME/usb-write-protection-recovery.git
git push -u origin main
```

Alternatively, GitHub's **Add file → Upload files** interface accepts the extracted content; preserve all directories and hidden files (`.github`, `.gitignore`, `.gitattributes`).

## Add screenshots carefully

Screenshots with USB serial numbers, file names, operating-system usernames or private documents should be **redacted**. Add only images you own/have permission to publish, and cite them from documentation using relative paths. The original support-session screenshots were deliberately not bundled.

## Add third-party software responsibly

If you obtain explicit redistribution rights later, publish a **versioned GitHub Release** with:

- Exact controller/NAND/firmware compatibility and source/provenance;
- Software vendor and license/redistribution permission;
- SHA-256 from a trusted build;
- Malware/security inspection statement (not a "guaranteed safe" claim);
- Warning that the archive is not appropriate for other USB controllers.

Otherwise **link only** to a legitimate vendor distribution or provide identifying metadata and ask users to obtain the file themselves. A malicious utility in a repository named "open source" is still malicious; licensing the guide doesn't license the utility.

## Test before publishing

Linux/macOS, from repository root:

```bash
bash -n scripts/linux/usb-report.sh
bash -n scripts/macos/usb-report.sh
python3 -m json.tool software/manifest.example.json >/dev/null
```

On Windows, open `scripts/windows/usb-report.ps1` in an editor and inspect it; optionally run it in an authorized PowerShell environment. Do not use any script from an untrusted fork without review.

For improvements or corrections, see [CONTRIBUTING.md](../CONTRIBUTING.md).

## Publish the interactive, mobile-friendly guide (GitHub Pages)

The repository now also contains **`index.html`**, **`assets/styles.css`**, and **`assets/wizard.js`**. The site does not require a server, framework, API key, analytics account or paid service. All steps run inside the reader's browser; the page cannot execute OS commands or flash a USB.

1. Push all repository files to the default `main` branch (including `index.html`, `assets/`, `docs/`, and pre-rendered `.html` guide pages).
2. On GitHub open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Branch: **main**; Folder: **/(root)**; click **Save**.
5. After GitHub publishes the site, your URL is normally `https://YOUR-USERNAME.github.io/YOUR-REPO/`. GitHub Pages may take a few minutes to become accessible.
6. Open the deployed URL in a **mobile browser**. Test both language options and several diagnoses. Check that **each full-guide link** opens its corresponding HTML guide, and that Back / Still broken / Fixed work.
7. Add the public GitHub Pages URL to your repository **About → Website** field. Put a short introduction and `https://...` link at the top of your README when you know the final URL.

**Note:** Pages serves static files. The `.html` copies of guides are generated from Markdown for easier browser reading; contributors should edit **the Markdown source** and regenerate the HTML copies when needed (see `tests/build_pages.py`). The `.nojekyll` file prevents Jekyll from applying unwanted transformations.

## Why we do not ship a universal one-click EXE

Many failures require different paths: a missing letter, a RAW file system, fake NAND size, an encrypted drive, or failing USB controller cannot safely share one destructive action. The guided website is intentionally a **decision assistant**, not a device-programming application.

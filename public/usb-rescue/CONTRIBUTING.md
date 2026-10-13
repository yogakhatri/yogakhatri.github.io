# Contributing

Contributions are welcome: corrections, verified device IDs, updated official references, translations, and **non-destructive** diagnostic scripts.

## Documentation quality

- Put preservation and backup before erase/format steps.
- Name the *actual OS shell*: DiskPart, CMD, Windows PowerShell, macOS Terminal, or Linux.
- Use device **placeholders**, never unsafe hardcoded target identifiers.
- Mark command risk: read-only, changes attributes, or destructive.
- For factory tools, require **controller model + firmware/revision if available + NAND ID**, not merely VID/PID.
- Distinguish **observed test result** from **inference** and **user-reported success**.
- Prefer official technical documentation; include access dates if reporting volatile download links.
- Don't publish personal serials, usernames, USB file listings, phone numbers, or other identifying data in screenshots.
- Do not contribute binaries without redistribution permission and provenance check.

## Proposed case report format

```text
Model/advertised capacity:
Actual size:
OS and version:
Problem and exact error:
Current read-only / disk attribute values:
Second-host result:
Controller vendor and model:
USB VID/PID:
NAND / Flash ID:
Firmware (if known):
Tools + precise version:
Non-destructive steps tried:
Destructive steps (if authorized, after backup):
Observed result (with readback test):
Follow-up reliability observation:
References:
```

Open an issue first if submitting an untested firmware method or advice affecting external systems. Run `bash -n` on shell scripts, verify Markdown links, and check that no proprietary binaries or identifying screenshots accidentally enter the change.

## Add a new symptom to the guided website

1. First add a reproducible, cautious walkthrough at `docs/issues/my-issue.md` covering meaning, safest checks, Windows, macOS, Linux, escalation and actions to avoid.
2. Add a corresponding entry in the README symptom index and in `assets/wizard.js` (`issues` + reusable `steps`). Prefer **reuse** of existing safe step types instead of duplicate commands.
3. Preserve data safety: non-destructive inspections first, marked risk level for each step, and never show a destructive step as an automatic action.
4. Keep both English and Hindi wizard labels/descriptions up to date. Ask reviewers to verify details of all three OSes.
5. Regenerate the static HTML pages with `python3 tests/build_pages.py` and run `python3 tests/check_repo.py`.
6. Cite vendor or upstream documentation for new risky recommendations; attach redacted command outputs only. Unverified tools go in *research*, not as a verified download link.

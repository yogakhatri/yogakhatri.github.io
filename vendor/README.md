# Build-time dependency

Marked 17.0.5 is vendored from the bundled runtime's original npm distribution. `marked/marked.mjs` is the unchanged `lib/marked.esm.js`; its MIT license is preserved in `marked/LICENSE.md`. It runs only at build time, never in a visitor's browser.

Upstream: https://github.com/markedjs/marked/tree/v17.0.5

Markdown source is trusted repository content, reviewed before publication. Raw HTML and unsafe URL schemes are rejected by the content renderer.

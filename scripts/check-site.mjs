import { access, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const htmlPath = join(rootDir, 'index.html');
const cssPath = join(rootDir, 'style.css');
const jsPath = join(rootDir, 'index.js');
const robotsPath = join(rootDir, 'robots.txt');
const sitemapPath = join(rootDir, 'sitemap.xml');

/**
 * Reads a UTF-8 project file from the repository root.
 * @param {string} path Absolute path to the file.
 * @returns {Promise<string>} File contents.
 */
async function readProjectFile(path) {
  return readFile(path, 'utf8');
}

/**
 * Extracts attribute values from HTML for a given attribute name.
 * @param {string} html HTML source.
 * @param {string} attribute Attribute to extract.
 * @returns {string[]} Attribute values.
 */
function extractAttributes(html, attribute) {
  const values = [];
  const pattern = new RegExp(attribute + '="([^"]+)"', 'g');
  let match = pattern.exec(html);

  while (match) {
    values.push(match[1]);
    match = pattern.exec(html);
  }

  return values;
}

/**
 * Returns unique duplicate values from an array.
 * @param {string[]} values Values to inspect.
 * @returns {string[]} Duplicate values.
 */
function findDuplicates(values) {
  const seen = new Set();
  const duplicates = new Set();

  values.forEach((value) => {
    if (seen.has(value)) {
      duplicates.add(value);
    }
    seen.add(value);
  });

  return Array.from(duplicates);
}

/**
 * Checks whether a local repository file exists.
 * @param {string} relativePath Local path from the repository root.
 * @returns {Promise<void>}
 */
async function assertLocalFileExists(relativePath) {
  await access(join(rootDir, relativePath.replace(/^\.\//, '')));
}

/**
 * Runs static checks that protect the no-build GitHub Pages workflow.
 * @returns {Promise<void>}
 */
async function main() {
  const [html, css, js, robots, sitemap] = await Promise.all([
    readProjectFile(htmlPath),
    readProjectFile(cssPath),
    readProjectFile(jsPath),
    readProjectFile(robotsPath),
    readProjectFile(sitemapPath)
  ]);
  const failures = [];

  if (!html.includes('<main id="main">')) {
    failures.push('index.html must include <main id="main"> for skip-link accessibility.');
  }

  if (!html.includes('rel="stylesheet" href="style.css"')) {
    failures.push('index.html must load style.css as the single stylesheet source.');
  }

  if (!html.includes('src="index.js" defer')) {
    failures.push('index.html must load index.js with defer.');
  }

  if (!css.includes('@media (max-width: 720px)')) {
    failures.push('style.css must include the mobile breakpoint.');
  }

  if (!js.includes('@param') || !js.includes('@returns')) {
    failures.push('index.js should keep JSDoc coverage for maintainability.');
  }

  if (!html.includes('<meta name="robots" content="index, follow, max-image-preview:large">')) {
    failures.push('index.html must include crawl-friendly robots metadata.');
  }

  if (!html.includes('<link rel="canonical" href="https://yogakhatri.github.io/">')) {
    failures.push('index.html must include the canonical portfolio URL.');
  }

  if (!html.includes('type="application/ld+json"')) {
    failures.push('index.html must include JSON-LD structured data.');
  }

  const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (schemaMatch) {
    try {
      const schema = JSON.parse(schemaMatch[1]);
      const graphTypes = (schema['@graph'] || []).map((entry) => entry['@type']);

      ['Person', 'WebSite', 'ItemList'].forEach((type) => {
        if (!graphTypes.includes(type)) {
          failures.push('JSON-LD must include a ' + type + ' node.');
        }
      });
    } catch {
      failures.push('JSON-LD structured data must be valid JSON.');
    }
  }

  if (!robots.includes('Sitemap: https://yogakhatri.github.io/sitemap.xml')) {
    failures.push('robots.txt must point crawlers to sitemap.xml.');
  }

  if (!sitemap.includes('<loc>https://yogakhatri.github.io/</loc>')) {
    failures.push('sitemap.xml must include the canonical home page.');
  }

  const duplicateIds = findDuplicates(extractAttributes(html, 'id'));
  if (duplicateIds.length > 0) {
    failures.push('Duplicate HTML ids found: ' + duplicateIds.join(', '));
  }

  const localSources = extractAttributes(html, 'src')
    .concat(extractAttributes(html, 'href'))
    .filter((value) => !value.startsWith('#'))
    .filter((value) => !value.startsWith('http'))
    .filter((value) => !value.startsWith('mailto:'));

  await Promise.all(localSources.map(async (source) => {
    try {
      await assertLocalFileExists(source);
    } catch {
      failures.push('Missing local asset: ' + source);
    }
  }));

  if (failures.length > 0) {
    console.error(failures.map((failure) => '- ' + failure).join('\n'));
    process.exitCode = 1;
    return;
  }

  console.log('Static site checks passed.');
}

await main();

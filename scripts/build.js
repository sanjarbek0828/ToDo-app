/**
 * Zero-dependency build & bundler for TaskFlow.
 * 1. Bundles modular JS into a clean single bundle (js/bundle.js).
 * 2. Prepares the 'www' distribution directory for Capacitor Android packaging.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const jsDir = path.resolve(rootDir, 'js');
const wwwDir = path.resolve(rootDir, 'www');

const jsFiles = [
  'i18n.js',
  'storage.js',
  'notifications.js',
  'tasks.js',
  'ui.js',
  'app.js'
];

// 1. Bundle JS
let unifiedBundle = `/**
 * TaskFlow Application Bundle (Pure Vanilla JS)
 * Runs directly on file:/// without CORS restrictions and in Capacitor Android WebViews.
 */
(function() {
  'use strict';

`;

jsFiles.forEach(file => {
  const filePath = path.resolve(jsDir, file);
  let code = fs.readFileSync(filePath, 'utf8');

  // Remove import statements
  code = code.replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');

  // Remove export keywords so declarations become shared inside the closure
  code = code.replace(/export\s+const\s+/g, 'const ');
  code = code.replace(/export\s+function\s+/g, 'function ');
  code = code.replace(/export\s+class\s+/g, 'class ');
  code = code.replace(/export\s*\{\s*[\s\S]*?\s*\};?/g, '');
  code = code.replace(/export\s+default\s+/g, '');

  unifiedBundle += `\n// ==================== ${file} ====================\n${code}\n`;
});

unifiedBundle += `\n})();\n`;

const outputPath = path.resolve(jsDir, 'bundle.js');
fs.writeFileSync(outputPath, unifiedBundle, 'utf8');
console.log(`✓ Generated ${outputPath} (${(unifiedBundle.length / 1024).toFixed(1)} KB)`);

// 2. Prepare 'www' for Capacitor
if (fs.existsSync(wwwDir)) {
  fs.rmSync(wwwDir, { recursive: true, force: true });
}
fs.mkdirSync(wwwDir, { recursive: true });

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(child => {
      copyRecursive(path.join(src, child), path.join(dest, child));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Copy index.html, css, assets, js to www
fs.copyFileSync(path.resolve(rootDir, 'index.html'), path.resolve(wwwDir, 'index.html'));
copyRecursive(path.resolve(rootDir, 'css'), path.resolve(wwwDir, 'css'));
copyRecursive(path.resolve(rootDir, 'assets'), path.resolve(wwwDir, 'assets'));

const wwwJsDir = path.resolve(wwwDir, 'js');
if (!fs.existsSync(wwwJsDir)) fs.mkdirSync(wwwJsDir, { recursive: true });
fs.copyFileSync(outputPath, path.resolve(wwwJsDir, 'bundle.js'));

console.log('✓ Prepared www/ directory for Capacitor Android packaging.');

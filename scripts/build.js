/**
 * Zero-dependency bundler for TaskFlow.
 * Concatenates and wraps modular JavaScript files into a single bundle (js/bundle.js)
 * allowing the application to run seamlessly under both `file://` protocol and `http://` web servers.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const jsDir = path.resolve(rootDir, 'js');

const files = [
  'i18n.js',
  'storage.js',
  'notifications.js',
  'tasks.js',
  'ui.js',
  'app.js'
];

let bundleContent = `/**
 * TaskFlow Application Bundle (Auto-generated)
 * Compatible with file:// protocol, local HTTP servers, and Capacitor Android.
 */
(function() {
  'use strict';
`;

files.forEach(file => {
  const filePath = path.resolve(jsDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    return;
  }

  let code = fs.readFileSync(filePath, 'utf8');

  // Strip ES6 import statements
  code = code.replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');

  // Strip 'export const', 'export function', 'export class', 'export'
  code = code.replace(/export\s+const\s+/g, 'const ');
  code = code.replace(/export\s+function\s+/g, 'function ');
  code = code.replace(/export\s+class\s+/g, 'class ');
  code = code.replace(/export\s*\{\s*[\s\S]*?\s*\};?/g, '');
  code = code.replace(/export\s+default\s+/g, '');

  bundleContent += `\n/* --- START: ${file} --- */\n{\n${code}\n}\n/* --- END: ${file} --- */\n`;
});

// Since files were enclosed in block scopes, let's create a unified closure that exposes needed symbols across modules
// Let's create a clean single-scope bundle
let unifiedBundle = `/**
 * TaskFlow Application Bundle (Pure Vanilla JS)
 * Runs directly on file:/// without CORS restrictions and in Capacitor Android WebViews.
 */
(function() {
  'use strict';

`;

files.forEach(file => {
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

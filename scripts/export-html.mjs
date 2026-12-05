import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const tmpOutDir = path.join(rootDir, 'dist-single');
const targetFile = path.join(rootDir, 'public', 'social-boost.html');

fs.rmSync(tmpOutDir, { recursive: true, force: true });

execSync('npx vite build --outDir dist-single', {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_EXPORT_HTML: 'true',
  },
});

let html = fs.readFileSync(path.join(tmpOutDir, 'index.html'), 'utf8');

// Inline CSS stylesheets
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/gi,
  (_match, href) => {
    const cleanPath = href.replace(/^\//, '');
    const cssPath = path.join(tmpOutDir, cleanPath);
    const css = fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style');
    return `<style>${css}</style>`;
  }
);

// Collect and inline module scripts before </body>
const inlineScripts = [];
html = html.replace(
  /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/gi,
  (_match, src) => {
    const cleanPath = src.replace(/^\//, '');
    const jsPath = path.join(tmpOutDir, cleanPath);
    const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script/gi, '<\\/script');
    inlineScripts.push(`<script type="module">${js}</script>`);
    return '';
  }
);

if (inlineScripts.length > 0) {
  html = html.replace('</body>', () => `${inlineScripts.join('\n')}\n  </body>`);
}

fs.mkdirSync(path.dirname(targetFile), { recursive: true });
fs.writeFileSync(targetFile, html, 'utf8');
fs.rmSync(tmpOutDir, { recursive: true, force: true });

const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Generated self-contained HTML at ${targetFile} (${sizeKb} KB)`);

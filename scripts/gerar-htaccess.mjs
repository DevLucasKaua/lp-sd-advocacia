#!/usr/bin/env node
/**
 * Escreve public/.htaccess com o canonical do `site.url` do conteudo.json:
 * força HTTPS e o host exato (com ou sem www, conforme o cliente registrou).
 * Roda antes do build (`npm run build`).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const raiz = resolve(import.meta.dirname, "..");
const { site } = JSON.parse(readFileSync(resolve(raiz, "conteudo.json"), "utf8"));
const host = new URL(site.url).host;
const semWww = host.replace(/^www\./, "");
const regraHost = host.startsWith("www.")
  ? `  RewriteCond %{HTTP_HOST} !^www\\. [NC]`
  : `  RewriteCond %{HTTP_HOST} ^www\\. [NC]`;

const htaccess = `# Site estático exportado pelo Next.js. Gerado por scripts/gerar-htaccess.mjs.

Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

# Canonical: força HTTPS e o host ${host}
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_HOST} ^(www\\.)?${semWww.replace(/\./g, "\\.")}$ [NC]
  RewriteCond %{HTTPS} off [OR]
${regraHost}
  RewriteRule ^ https://${host}%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript application/json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`;

writeFileSync(resolve(raiz, "public", ".htaccess"), htaccess);
console.log(`public/.htaccess gerado para ${host}`);

import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

function previewNoindexPlugin(): Plugin {
  // Cloudflare Pages sets CF_PAGES_BRANCH for each deployment.
  // The production branch is design/premium-final-v3; every other Cloudflare branch is a preview.
  const pagesBranch = process.env.CF_PAGES_BRANCH;
  const isCloudflarePreview = Boolean(pagesBranch && pagesBranch !== 'design/premium-final-v3');

  let outputDirectory = '';

  return {
    name: 'cloudflare-preview-noindex',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      // Local builds and the configured production branch keep their authored SEO metadata.
      if (!isCloudflarePreview) return;

      let updatedHtmlFiles = 0;

      async function applyNoindex(directory: string): Promise<void> {
        const entries = await readdir(directory, { withFileTypes: true });

        for (const entry of entries) {
          const filePath = join(directory, entry.name);

          if (entry.isDirectory()) {
            await applyNoindex(filePath);
            continue;
          }

          if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.html')) continue;

          const html = await readFile(filePath, 'utf8');
          const robotsTag = '<meta name="robots" content="noindex, nofollow">';
          const robotsMetaPattern = /<meta\s+name=(["'])robots\1[^>]*>/i;
          const updatedHtml = robotsMetaPattern.test(html)
            ? html.replace(robotsMetaPattern, robotsTag)
            : html.replace(/<\/head>/i, '  ' + robotsTag + '\n  </head>');

          if (updatedHtml === html) {
            throw new Error('Could not safely add preview noindex metadata to ' + filePath);
          }

          await writeFile(filePath, updatedHtml, 'utf8');
          updatedHtmlFiles += 1;
        }
      }

      await applyNoindex(outputDirectory);

      if (updatedHtmlFiles === 0) {
        throw new Error('Preview noindex protection found no HTML files in the build output.');
      }

      console.info(
        '[preview-noindex] Applied noindex, nofollow to ' + updatedHtmlFiles +
        ' HTML files for branch "' + pagesBranch + '".',
      );
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), previewNoindexPlugin()],
});

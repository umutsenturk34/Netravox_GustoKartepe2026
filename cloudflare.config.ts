import { bindings, defineConfig, defineWorker } from 'cf/config';
import { createWorkersResponseStoreSelfContainedConfig } from '@vinext/cloudflare/cache/config';

const cache = await createWorkersResponseStoreSelfContainedConfig({
  worker: 'netravox-gustokartepe2026',
  bucket: 'netravox-gusto-kartepe-2026-response-store-cache-bodies',
});

export default defineConfig({
  worker: defineWorker({
    ...cache,

    name: 'netravox-gustokartepe2026',
    entrypoint: 'vinext/server/fetch-handler',

    compatibilityDate: '2026-11-30',
    compatibilityFlags: ['nodejs_compat'],

    // Match the remote (Dashboard) settings so deploy does not report a conflict.
    workersDev: false,
    previewUrls: false,

    assets: {
      htmlHandling: 'none',
      notFoundHandling: 'none',
      runWorkerFirst: ['/*', '!/_next/static/*', '!/*/_next/static/*'],
    },

    env: {
      ...cache.env,

      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),

      BACKEND_URL: bindings.secret(),
      TENANT_SLUG: bindings.secret(),
      NEXT_PUBLIC_SITE_URL: bindings.secret(),
      REVALIDATE_SECRET: bindings.secret(),
      NEXT_PUBLIC_CDN_HOSTNAME: bindings.secret(),
    },
  }),
});

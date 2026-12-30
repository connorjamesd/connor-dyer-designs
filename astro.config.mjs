// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // MDX lets case-study files mix markdown prose with block components
  // (Lede, ImageBlock, Gallery, HorizontalGallery)
  integrations: [mdx()],
});

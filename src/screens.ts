import type { ImageMetadata } from 'astro';
import type { Lang, ScreenName } from './i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/screens/*/*.png', {
  eager: true,
});

export const screen = (lang: Lang, name: ScreenName): ImageMetadata => {
  const file = files[`./assets/screens/${lang}/${name}.png`];
  if (!file) throw new Error(`Missing screenshot: ${lang}/${name}.png`);
  return file.default;
};

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, process.env.PALABI_LEGAL_DIR ?? '../palabi-app-starter/palabi/docs/legal');
const target = join(root, 'src/content/legal');

const documents = { privacy: 'privacy-policy', terms: 'terms' };
const languages = ['uk', 'en', 'es', 'it'];
const fallbackTitles = {
  es: { privacy: 'Política de privacidad', terms: 'Condiciones de uso' },
  it: { privacy: 'Informativa sulla privacy', terms: 'Termini di utilizzo' },
};

const draftFlag = (file) => {
  if (!existsSync(file)) return true;
  const match = /^draft:\s*(true|false)\s*$/m.exec(readFileSync(file, 'utf8'));
  return match ? match[1] === 'true' : true;
};

const clean = (markdown) => {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const heading = lines.findIndex((line) => line.startsWith('# '));
  const title = heading >= 0 ? lines[heading].slice(2).trim() : '';
  let rest = heading >= 0 ? lines.slice(heading + 1) : lines;
  while (rest.length && rest[0].trim() === '') rest.shift();
  if (rest[0]?.startsWith('>')) {
    while (rest.length && rest[0].startsWith('>')) rest.shift();
    while (rest.length && rest[0].trim() === '') rest.shift();
  }
  return { title, body: rest.join('\n').trimEnd() };
};

for (const lang of languages) {
  mkdirSync(join(target, lang), { recursive: true });
  for (const [slug, name] of Object.entries(documents)) {
    const out = join(target, lang, `${slug}.md`);
    const input = join(source, `${name}.${lang}.md`);
    const draft = draftFlag(out);
    let title = fallbackTitles[lang]?.[slug] ?? slug;
    let body = '';
    if (existsSync(input)) {
      const cleaned = clean(readFileSync(input, 'utf8'));
      title = cleaned.title || title;
      body = cleaned.body;
    }
    const front = `---\ntitle: ${JSON.stringify(title)}\ndraft: ${draft}\n---\n`;
    writeFileSync(out, body ? `${front}\n${body}\n` : front);
    console.log(`${lang}/${slug}.md  draft=${draft}  ${body ? 'synced' : 'no source'}`);
  }
}

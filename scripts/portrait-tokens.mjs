// Export only the Neutral tokens used by the portrait, without a global reset.
import { writeFileSync } from 'node:fs';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

const names = ['radius-page', 'radius-full', 'duration-medium-max'];
const rules = names.map(name => `  --${name}: ${neutralTheme.tokens[`--${name}`]};`);
writeFileSync(new URL('../src/styles/portrait-tokens.css', import.meta.url),
  `/* Generated with node scripts/portrait-tokens.mjs */\n.portrait-stage {\n${rules.join('\n')}\n}\n`);

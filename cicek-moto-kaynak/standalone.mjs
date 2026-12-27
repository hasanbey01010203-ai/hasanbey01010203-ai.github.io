// Oda ve mağaza betikleri yalnız sitede çalışır. Tek kişilik dosya dış kaynak istemez.
import { readFileSync, writeFileSync } from 'node:fs';
const read = (name) => readFileSync(new URL('../cicek-moto/' + name, import.meta.url), 'utf8');
const output = read('index.html')
  .replace('<script src="/cihaz.js"></script>', '')
  .replace('<script src="/online.js"></script>', '')
  .replace('<link rel="stylesheet" href="oyun.css?v=66bd332">', () => '<style>' + read('oyun.css') + '</style>')
  .replace(
    '<script src="oyun.js?v=66bd332"></script>',
    () => '<script>' + read('oyun.js').replace(/<\/script/gi, '<\\/script') + '</script>',
  );
writeFileSync(process.argv[2] || 'Cicek-Moto.html', output);

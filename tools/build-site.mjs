/*
 * Arma el sitio publicado (waltermolina.pro) a partir de las páginas de la v2.
 *
 *   node tools/build-site.mjs <carpeta-de-salida>
 *
 * Páginas (cada una en español y, debajo de /br, empezando en portugués):
 *   /                 v2/index.html          inicio: el curso Barbero Rico primero, después la consultoría
 *   /barbero-rico/    v2/barbero-rico.html   página de venta del curso (pago por Hotmart)
 *   /consultoria/     v2/consultoria.html    consultoría de visagismo
 *   /br/, /br/barbero-rico/, /br/consultoria/
 *
 * - Sin probador de versiones (<html data-final>), sin v1/v3.
 * - Rutas absolutas (/assets/..., /v2/...), así cada página funciona en cualquier carpeta.
 * - Las direcciones viejas (/v2/consultoria.html, /v1/, ...) redirigen.
 *
 * Para cambiar el sitio, editá v2/*.html, v2/style.css, v2/textos.js, v2/app.js o assets/, y volvé a correr este script.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
// seguridad: la carpeta de salida se borra entera, así que nunca puede ser el repo, algo que lo contenga,
// ni otra carpeta del repo que no sea dist/
const inRepo = !path.relative(ROOT, OUT).startsWith('..');
const holdsRepo = !path.relative(OUT, ROOT).startsWith('..');
if (holdsRepo || (inRepo && path.relative(ROOT, OUT).split(path.sep)[0] !== 'dist')) {
  console.error('La salida tiene que ser dist/ o una carpeta fuera del repo.'); process.exit(1);
}

const SITE = 'https://waltermolina.pro';
const PAGES = [
  {
    src: 'index.html', dir: '',
    pt: { title: 'Walter Molina · Barbeiro e consultor visagista',
      desc: 'Walter Molina — barbeiro e consultor visagista. Barbero Rico, o curso para barbeiros que querem dobrar o faturamento com os mesmos clientes, e a consultoria de visagismo online.' }
  },
  {
    src: 'barbero-rico.html', dir: 'barbero-rico',
    pt: { title: 'Barbero Rico · Walter Molina',
      desc: 'Barbero Rico, o curso online de Walter Molina: dobre o seu faturamento com os mesmos clientes. Em que momento oferecer cada serviço adicional, com quais palavras, e como vender produtos sem parecer vendedor.' }
  },
  {
    src: 'consultoria.html', dir: 'consultoria',
    pt: { title: 'Consultoria de visagismo · Walter Molina',
      desc: 'Consultoria de visagismo online 1 a 1 com Walter Molina: videoconferência online, projeto estratégico de imagem e um guia personalizado para melhorar a sua imagem.' }
  }
];

function url(prefix, dir) { return SITE + prefix + '/' + (dir ? dir + '/' : ''); }

function build(page, lang) {
  let html = fs.readFileSync(path.join(ROOT, 'v2', page.src), 'utf8');
  const swap = (from, to, all = false) => {
    if (!html.includes(from)) throw new Error('No encontré en v2/' + page.src + ': ' + from);
    html = all ? html.split(from).join(to) : html.replace(from, to);
  };
  const pre = lang === 'pt' ? '/br' : '';

  swap('<html ', '<html data-final ');
  swap('"../assets/', '"/assets/', true);
  html = html.replace(/href="([a-z-]+\.css)"/g, 'href="/v2/$1"');
  swap('src="textos.js"', 'src="/v2/textos.js"');
  swap('src="app.js"', 'src="/v2/app.js"');
  // links entre páginas, siempre dentro del mismo idioma
  html = html.split('href="index.html"').join('href="' + pre + '/"');
  html = html.split('href="barbero-rico.html"').join('href="' + pre + '/barbero-rico/"');
  html = html.split('href="consultoria.html"').join('href="' + pre + '/consultoria/"');
  if (/href="[a-z-]+\.html|\.\.\//.test(html)) throw new Error('Quedó un link relativo en ' + page.src);

  if (lang === 'pt') {
    swap('<html data-final lang="es"', '<html data-final lang="pt-BR" data-lang-start="pt"');
    html = html.replace(/<title([^>]*)>[^<]*<\/title>/, '<title$1>' + page.pt.title + '</title>');
    html = html.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + page.pt.desc + '">');
  }
  const alt = '<link rel="canonical" href="' + url(pre, page.dir) + '">\n' +
    '<link rel="alternate" hreflang="es" href="' + url('', page.dir) + '">\n' +
    '<link rel="alternate" hreflang="pt-BR" href="' + url('/br', page.dir) + '">\n' +
    '<link rel="alternate" hreflang="x-default" href="' + url('', page.dir) + '">\n';
  html = html.replace('</head>', alt + '</head>');
  return html;
}

fs.rmSync(OUT, { recursive: true, force: true });
for (const page of PAGES) {
  for (const lang of ['es', 'pt']) {
    const dir = path.join(OUT, lang === 'pt' ? 'br' : '', page.dir);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), build(page, lang));
  }
}
fs.mkdirSync(path.join(OUT, 'v2'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'v2'))) {
  if (/\.(css|js)$/.test(f)) fs.copyFileSync(path.join(ROOT, 'v2', f), path.join(OUT, 'v2', f));
}
fs.cpSync(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true });

// Netlify: las direcciones viejas de los prototipos (los archivos que existen, como v2/style.css, no se tocan)
const REDIRECTS = [
  ['/v2/consultoria.html', '/consultoria/'],
  ['/v2/barbero-rico.html', '/barbero-rico/'],
  ['/curso', '/barbero-rico/'],
  ['/curso/', '/barbero-rico/'],
  ['/v1/*', '/'], ['/v2/*', '/'], ['/v3/*', '/'],
  ['/atelier/*', '/'], ['/blueprint/*', '/'], ['/impacto/*', '/'], ['/anteriores.html', '/']
];
fs.writeFileSync(path.join(OUT, '_redirects'), REDIRECTS.map(([a, b]) => a + '  ' + b + '  301').join('\n') + '\n');

console.log('Sitio listo en ' + OUT);

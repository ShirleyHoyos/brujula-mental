import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const dist = 'dist';
const site = process.env.SITE_URL || 'https://tu-dominio-psicologia.com';
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const origin = new URL(site).origin;
const files = new Set(readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative(dist, join(entry.parentPath, entry.name)).replaceAll('\\', '/')));
const pages = [...files].filter(file => file.endsWith('.html'));

const services = [
  'terapia-individual-adultos',
  'ansiedad-y-estres',
  'duelo-y-cambios-vitales',
  'autoestima-y-limites',
];

function read(file) {
  assert.ok(files.has(file), 'Falta el archivo ' + file);
  return readFileSync(join(dist, file), 'utf8');
}

function assertPublished(url, source) {
  const pathname = decodeURIComponent(url.pathname);
  assert.ok(pathname.startsWith(base + '/'), source + ' apunta fuera de la base: ' + pathname);
  const file = pathname.slice(base.length + 1).replace(/\/$/, '');
  assert.ok(
    files.has(file) || files.has(file + '.html') || files.has(file ? file + '/index.html' : 'index.html'),
    source + ' apunta a un recurso inexistente: ' + pathname,
  );
}

test('La navegación y los recursos están disponibles bajo la ruta de publicación', () => {
  for (const file of ['index.html', 'agendar/index.html', 'articulos/index.html', 'sobre-mi/index.html', '404.html']) {
    assert.ok(files.has(file), 'Falta la página ' + file);
  }

  for (const file of pages) {
    const html = read(file);
    const current = new URL(base + '/' + file.replace(/(^|\/)index\.html$/, '$1'), origin);
    for (const [, attribute] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const url = new URL(attribute.replaceAll('&amp;', '&'), current);
      if (url.origin === origin) assertPublished(url, file);
    }
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const openGraphImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(canonical && openGraphImage, 'Faltan metadatos en ' + file);
    assert.equal(new URL(canonical).origin, origin, file);
    assertPublished(new URL(canonical), file);
    if (new URL(openGraphImage).origin === origin) assertPublished(new URL(openGraphImage), file);
    if (process.env.PUBLIC_PREVIEW === 'true') {
      assert.match(html, /<meta name="robots" content="noindex, nofollow"/, file);
    }
  }
});

test('Robots y sitemap usan la URL y la ruta de publicación', () => {
  const sitemapIndex = origin + base + '/sitemap-index.xml';
  assert.ok(read('robots.txt').includes('Sitemap: ' + sitemapIndex));
  const sitemap = [...read('sitemap-index.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.ok(sitemap.length > 0);
  for (const [, entry] of sitemap) {
    const url = new URL(entry);
    assert.equal(url.origin, origin);
    assertPublished(url, 'sitemap-index.xml');
    const sitemapFile = decodeURIComponent(url.pathname).slice(base.length + 1);
    const links = [...read(sitemapFile).matchAll(/<loc>([^<]+)<\/loc>/g)];
    assert.ok(links.length > 0);
    for (const [, link] of links) {
      const page = new URL(link);
      assert.equal(page.origin, origin);
      assertPublished(page, sitemapFile);
      assert.doesNotMatch(page.pathname, /\/404(?:\/|\.html)?$/);
    }
  }
});

test('Los cuatro servicios muestran la duración y las tarifas aprobadas', () => {
  const index = read('servicios/index.html');
  const home = read('index.html');
  const booking = read('agendar/index.html');
  assert.equal([...home.matchAll(/>\s*Modalidades y tarifas\s*<\/h2>/g)].length, 1);
  assert.match(home, /Estas tarifas se aplican desde la primera consulta/);
  assert.match(booking, /La primera consulta dura 60 minutos\. Su tarifa es de S\/ 100 en modalidad virtual o S\/ 130 en modalidad presencial/);
  for (const service of services) {
    assert.ok(index.includes(base + '/servicios/' + service));
    const detail = read('servicios/' + service + '/index.html');
    assert.match(detail, />60 minutos<\/span>/);
    assert.match(detail, />S\/ 100<\/span>/);
    assert.ok(detail.includes(base + '/agendar?servicio=' + service));
    assert.match(detail, />S\/ 130<\/span>/);
  }
});

test('Los enlaces y el formulario de citas preparan WhatsApp para el número configurado', () => {
  const phone = '51986625219';
  for (const file of pages) {
    const links = [...read(file).matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)];
    assert.ok(links.length > 0, 'Falta WhatsApp en ' + file);
    for (const [, href] of links) {
      const target = new URL(href);
      assert.equal(target.pathname, '/' + phone, file);
      assert.ok(target.searchParams.get('text'), file);
    }
  }

  const booking = read('agendar/index.html');
  const formPhone = booking.match(/data-phone="(\d+)"/)?.[1];
  assert.equal(formPhone, phone);
  const scripts = [...booking.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  const bookingScript = scripts.map(([, attributes, body]) => {
    const url = attributes.match(/src="([^"]+)"/)?.[1];
    if (!url) return body;
    const scriptUrl = new URL(url, origin);
    return scriptUrl.origin === origin ? read(scriptUrl.pathname.slice(base.length + 1)) : '';
  }).find(script => script.includes('booking-form') && script.includes('wa.me'));
  assert.ok(bookingScript, 'Falta el código del formulario en la compilación');

  const inputs = {
    name: 'Consulta ficticia',
    service: 'Ansiedad y Estrés Laboral',
    modality: 'Presencial (Jesús María)',
    schedule: 'Sábados por la mañana',
    channel: 'Recomendación',
    notes: 'Consulta de prueba sobre horarios',
  };
  const general = 'Consulta general / Orientación inicial';
  const serviceField = {
    value: general,
    options: [
      { value: general, dataset: {} },
      { value: inputs.service, dataset: { serviceId: 'ansiedad-y-estres' } },
    ],
  };

  for (const [search, expectedService] of [
    ['', general],
    ['?servicio=desconocido', general],
    ['?servicio=ansiedad-y-estres', inputs.service],
  ]) {
    serviceField.value = general;
    let submit;
    let destination;
    const form = {
      dataset: { phone: formPhone },
      querySelector: () => serviceField,
      reportValidity: () => true,
      addEventListener: (event, callback) => {
        if (event === 'submit') submit = callback;
      },
    };
    runInNewContext(bookingScript, {
      URLSearchParams,
      document: { getElementById: (id) => id === 'booking-form' ? form : null },
      FormData: class {
        get(key) { return key === 'service' ? serviceField.value : inputs[key] ?? null; }
      },
      window: { location: { search }, open: (url) => { destination = new URL(url); } },
    });
    assert.equal(serviceField.value, expectedService);
    assert.equal(typeof submit, 'function');
    submit({ preventDefault() {} });
    assert.equal(destination?.origin, 'https://wa.me');
    assert.equal(destination.pathname, '/' + phone);
    for (const value of Object.values({ ...inputs, service: expectedService })) {
      assert.ok(destination.searchParams.get('text')?.includes(value), 'Falta en el mensaje: ' + value);
    }
  }
});

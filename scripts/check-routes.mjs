import assert from 'node:assert/strict';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

const routes = [
  ['/', 'Make your brand'],
  ['/services', 'The right mix for meaningful growth.'],
  ['/work', 'Ideas made tangible.'],
  ['/clients', 'For brands ready to move forward.'],
  ['/about', 'Thoughtful work. Clear purpose.'],
  ['/process', 'A clear route from idea to impact.'],
  ['/faq', 'Answers before we begin.'],
  ['/contact', 'Tell us what you’re building.']
];

globalThis.sessionStorage = {getItem: () => null};
const vite = await createServer({server: {middlewareMode: true}, appType: 'custom'});
try {
  const {default: App} = await vite.ssrLoadModule('/src/App.jsx');
  for (const [pathname, heading] of routes) {
    globalThis.window = {location: {pathname, search: ''}};
    const html = renderToString(React.createElement(App));
    assert.ok(html.includes(heading), `${pathname} did not render its heading`);
    assert.ok(html.includes('href="/contact"'), `${pathname} lost its contact navigation`);
    assert.ok(html.includes('class="footer"'), `${pathname} lost the shared footer`);
    if (pathname !== '/') assert.ok(html.includes('class="hero page-hero"'), `${pathname} lost the shared hero layout`);
    if (pathname === '/contact') assert.ok(html.indexOf('What to share.') < html.indexOf('id="contact"'), 'Contact form should follow the guide');
    console.log(`✓ ${pathname}`);
  }
} finally {
  await vite.close();
}

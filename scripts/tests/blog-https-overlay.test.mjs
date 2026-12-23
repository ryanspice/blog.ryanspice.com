import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { hasRyanBlogUpgrade, ryanBlogUpgrade } from '../assert-ryan-blog-https.mjs';

const overlay = readFileSync(new URL('../../static/.htaccess', import.meta.url), 'utf8');
const adapters = '# BEGIN PHP adapter\nRewriteRule ^.*$ /router.php [QSA,L]';

test('Ryan host upgrade is the first rule in source and built host overlays', () => {
	assert.equal(hasRyanBlogUpgrade(overlay), true);
	for (const label of ['blog.ryanspice.com', 'blog.canopydigital.ca']) {
		assert.equal(hasRyanBlogUpgrade('# BEGIN ' + label + '\r\n' + overlay + '\r\n' + adapters), true);
	}
});

test('both guards and the permanent literal target must survive the build', () => {
	const [host, scheme, rule] = ryanBlogUpgrade;
	for (const changed of [
		overlay.replace(host, ''),
		overlay.replace(scheme, ''),
		overlay.replace(rule, ''),
		overlay.replace('R=308,L]', 'R=307,L]'),
		overlay + '\n' + rule,
		'RewriteRule ^legacy$ /other/ [L]\n' + overlay
	]) {
		assert.equal(hasRyanBlogUpgrade(changed), false);
	}
});

test('the copied overlay does not upgrade the other blog, portfolio or local preview', () => {
	const regex = ryanBlogUpgrade[0].split(' ')[2];
	const hosts = new RegExp(regex, 'i');
	for (const host of ['blog.ryanspice.com', 'BLOG.RYANSPICE.COM:80', 'blog.ryanspice.com.']) {
		assert.equal(hosts.test(host), true, host);
	}
	for (const host of ['blog.canopydigital.ca', 'ryanspice.com', 'localhost']) {
		assert.equal(hosts.test(host), false, host);
	}
});

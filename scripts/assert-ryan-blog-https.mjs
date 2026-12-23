// Keep the Git release in sync with the Ryan-only transport hardening.
export const ryanBlogUpgrade = Object.freeze([
	"RewriteCond %{HTTP_HOST} ^blog\\.ryanspice\\.com\\.?(?::80)?$ [NC]",
	"RewriteCond %{HTTPS} !=on",
	"RewriteRule ^ https://blog.ryanspice.com%{REQUEST_URI} [R=308,L]"
]);

/**
 * The generated root config has the host overlay before the PHP adapter.
 * Verify the exact first rewrite, including both conditions, in either site build.
 * @param {string} text
 * @returns {boolean}
 */
export function hasRyanBlogUpgrade(text) {
	const lines = text.split(/\r?\n/).map((line) => line.trim())
		.filter((line) => line.length > 0 && !line.startsWith('#'));
	const firstRule = lines.findIndex((line) => /^RewriteRule(?:\s|$)/i.test(line));
	if (firstRule < 2) return false;
	const [host, scheme, rule] = ryanBlogUpgrade;
	return lines[firstRule - 2] === host && lines[firstRule - 1] === scheme &&
		lines[firstRule] === rule && lines.filter((line) => line === rule).length === 1;
}

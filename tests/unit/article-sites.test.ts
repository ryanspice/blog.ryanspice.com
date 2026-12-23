import { describe, expect, it } from 'vitest';
import { articles } from '../../src/lib/articles';

// Unit tests build with the default (ryan) site id.
describe('per-site articles', () => {
	const slugs = articles.map((article) => article.slug);

	it('drops articles limited to another site', () => {
		expect(slugs).not.toContain('what-a-dot-delegate-actually-proves');
		expect(slugs).not.toContain('choosing-ai-coding-tool-when-model-isnt-the-product');
	});

	it('keeps articles without a sites list', () => {
		expect(slugs).toContain('cohere-command-a-plus-benchmarks');
	});
});

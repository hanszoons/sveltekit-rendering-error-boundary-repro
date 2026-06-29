import { error } from '@sveltejs/kit';
import { query } from '$app/server';

export const loadThing = query('unchecked', async (slug: string) => {
	if (slug !== 'exists') error(404, `"${slug}" not found`);
	return { slug, title: `Thing ${slug}` };
});

<script>
	import { page } from '$app/state';

	import { loadThing } from './data.remote.ts';

	const slug = $derived(page.params.slug);
	const thing = $derived(await loadThing(slug));
</script>

<h1>{thing.title}</h1>

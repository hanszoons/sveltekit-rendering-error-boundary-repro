<script>
	let { children } = $props();
</script>

<nav>
	<a href="/">home</a> |
	<a href="/thing/exists">thing/exists (ok)</a> |
	<a href="/thing/missing">thing/missing (404)</a>
</nav>
<hr />
{@render children()}

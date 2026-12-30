<script>
	let a = $state();
	let b = $state();
	let c = $state();
	const placeholder = { value: undefined, disabled: true };
	const attrs = { class: 'x' };
</script>

<select bind:value={a} defaultValue="a">
	<option {...placeholder}>Choose...</option>
	<option value="a">A</option>
</select>

<select bind:value={b} defaultValue="a">
	<option value={undefined} disabled>Choose...</option>
	<option value="a">A</option>
</select>

<select {...attrs}>
	<option {...placeholder}>Choose...</option>
	<option value="a" selected>A</option>
</select>

<!-- without an explicit default, the matching option is selected -->
<select bind:value={c}>
	<option value="a">A</option>
	<option {...placeholder}>Choose...</option>
</select>

<p>{a} {b} {String(c)}</p>

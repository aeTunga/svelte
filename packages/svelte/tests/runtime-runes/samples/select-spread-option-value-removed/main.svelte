<script>
	let value = $state(null);
	let options = $state([{ text: 'California', value: 'CA' }]);
</script>

<select bind:value>
	{#each options as { text, ...attrs }}
		<option {...attrs}>{text}</option>
	{/each}
</select>

<button onclick={() => (options = [{ text: 'London' }])}>remove</button>
<button onclick={() => (options = [{ text: 'California', value: 'CA' }])}>restore</button>

<p>{value}</p>

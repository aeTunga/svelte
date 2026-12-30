import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	async test({ assert, target }) {
		const [remove, restore] = target.querySelectorAll('button');
		const select = /** @type {HTMLSelectElement} */ (target.querySelector('select'));
		const p = /** @type {HTMLParagraphElement} */ (target.querySelector('p'));

		assert.equal(select.selectedIndex, -1);

		flushSync(() => remove.click());
		await Promise.resolve(); // mutation observer

		// a missing value is not the same as `null`
		assert.equal(select.selectedIndex, -1);
		assert.equal(select.options[0].hasAttribute('value'), false);

		select.selectedIndex = 0;
		select.dispatchEvent(new Event('change'));
		flushSync();
		assert.equal(p.textContent, 'London');

		flushSync(() => restore.click());
		await Promise.resolve();
		assert.equal(select.options[0].value, 'CA');

		select.selectedIndex = 0;
		select.dispatchEvent(new Event('change'));
		flushSync();
		assert.equal(p.textContent, 'CA');
	}
});

import { test } from '../../test';

export default test({
	test({ assert, target }) {
		const selects = target.querySelectorAll('select');

		assert.deepEqual(
			Array.from(selects, (select) => select.selectedIndex),
			[1, 1, 1, 1]
		);
		assert.equal(target.querySelector('p')?.textContent, 'a a undefined');
	}
});

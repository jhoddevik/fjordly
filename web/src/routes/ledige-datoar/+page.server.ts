import { loadOpptatt, loadPrisar } from '#lib/content/load';

export async function load() {
	const [opptatt, prisar] = await Promise.all([loadOpptatt(), loadPrisar()]);
	return {
		periodar: opptatt.items,
		prisar: prisar.items,
		example: opptatt.example || prisar.example
	};
}

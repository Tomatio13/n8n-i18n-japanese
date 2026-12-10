import { IT as useRootStore, mh as fetchProjectPolicies } from "./app-DW_Ttl3J.js";
import { Of as init_reactivity_esm_bundler, zf as shallowRef } from "./vendor-DPbs-c9m.js";
// ../../modules/type-availability-policies/frontend/src/composables/useProjectPolicies.ts
init_reactivity_esm_bundler();
/** `projects` stays `null` until a read succeeds. */
function useProjectPolicies() {
	const rootStore = useRootStore();
	const projects = shallowRef(null);
	let latestLoad = 0;
	async function load() {
		const thisLoad = ++latestLoad;
		try {
			const { projects: list } = await fetchProjectPolicies(rootStore.restApiContext);
			if (thisLoad === latestLoad) projects.value = list;
		} catch {}
	}
	return {
		projects,
		load
	};
}
export { useProjectPolicies as t };

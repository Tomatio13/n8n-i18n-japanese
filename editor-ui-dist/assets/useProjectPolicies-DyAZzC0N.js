import { Up as fetchProjectPolicies, tw as useRootStore } from "./app-YsJu0UWS.js";
import { Jf as shallowRef, Lf as init_reactivity_esm_bundler } from "./vendor-A743J4Eq.js";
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

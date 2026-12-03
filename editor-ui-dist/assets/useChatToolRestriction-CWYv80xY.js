import { Np as useNodeTypeRestriction, Wm as useProjectsStore, wf as useNodeTypesStore, xp as useTypeAvailability } from "./app-DB9oG4xh.js";
import { Lf as init_reactivity_esm_bundler, Qf as toValue, Vd as computed, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
// src/features/ai/chatHub/composables/useChatToolRestriction.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
/** Loads the policy that applies to chat tools. */
function useChatToolPolicy() {
	const projectsStore = useProjectsStore();
	return useTypeAvailability(() => projectsStore.personalProject?.id);
}
/** Loads the policy that applies to chat tools and reports whether `nodeType` is restricted. */
function useChatToolRestriction(nodeType) {
	const nodeTypesStore = useNodeTypesStore();
	useChatToolPolicy();
	const { isRestricted, restriction } = useNodeTypeRestriction(nodeType);
	return {
		isRestricted,
		restriction,
		typeName: computed(() => {
			const name = toValue(nodeType);
			if (!name) return "";
			return nodeTypesStore.getNodeType(name)?.displayName ?? name;
		})
	};
}
export { useChatToolRestriction as n, useChatToolPolicy as t };

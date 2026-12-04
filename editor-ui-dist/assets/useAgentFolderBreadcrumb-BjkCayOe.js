import { Gf as ref, Lf as init_reactivity_esm_bundler, Zo as useRouter, kf as watch, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { ew as useSettingsStore, tw as useRootStore, ug as PROJECT_AGENTS, yc as getFolderPath } from "./app-YsJu0UWS.js";
// src/features/agents/composables/useAgentFolderBreadcrumb.ts
init_reactivity_esm_bundler(), init_runtime_core_esm_bundler();
function useAgentFolderBreadcrumb(projectId, parentFolderId) {
	const rootStore = useRootStore();
	const settingsStore = useSettingsStore();
	const router = useRouter();
	const items = ref([]);
	watch([projectId, parentFolderId], async ([project, folderId], _, onCleanup) => {
		let current = true;
		onCleanup(() => {
			current = false;
		});
		items.value = [];
		if (!project || !folderId || !settingsStore.isFoldersFeatureEnabled) return;
		try {
			const tree = await getFolderPath(rootStore.restApiContext, project, folderId);
			const path = [];
			let node = tree[0];
			while (node) {
				path.push({
					id: node.id,
					label: node.name,
					href: router.resolve({
						name: PROJECT_AGENTS,
						params: { projectId: project },
						query: { folderId: node.id }
					}).href
				});
				node = node.children[0];
			}
			if (current) items.value = path;
		} catch {}
	}, { immediate: true });
	return items;
}
export { useAgentFolderBreadcrumb as t };

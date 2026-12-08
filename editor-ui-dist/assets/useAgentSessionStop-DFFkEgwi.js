import { If as ref, Of as init_reactivity_esm_bundler, Uf as toValue } from "./vendor-BW7FdCp6.js";
import { IT as useRootStore, Ki as useAgentPermissions, PI as useI18n, TT as useToast } from "./app-BHo1BH9q.js";
import { r as stopSession } from "./agentSessions.store-DZ13uLBR.js";
// src/features/agents/composables/useAgentSessionStop.ts
init_reactivity_esm_bundler();
function useAgentSessionStop(projectId, agentId) {
	const rootStore = useRootStore();
	const toast = useToast();
	const i18n = useI18n();
	const { canExecute } = useAgentPermissions(projectId);
	const stoppingSessionIds = ref(/* @__PURE__ */ new Set());
	async function stop(threadId) {
		if (!canExecute.value || stoppingSessionIds.value.has(threadId)) return false;
		stoppingSessionIds.value.add(threadId);
		try {
			await stopSession(rootStore.restApiContext, toValue(projectId), toValue(agentId), threadId);
			return true;
		} catch (error) {
			toast.showError(error, i18n.baseText("agentSessions.showError.stop"));
			return false;
		} finally {
			stoppingSessionIds.value.delete(threadId);
		}
	}
	return {
		canStop: canExecute,
		stoppingSessionIds,
		stop
	};
}
export { useAgentSessionStop as t };

import { Md as computed, Vo as useRoute, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { Gf as useInstanceAiReady } from "./app-SEEofTu-.js";
import { t as agentsEventBus } from "./agents.eventBus-CT1xVCk3.js";
// src/features/agents/composables/useAgentAssistantCredentialHelp.ts
init_runtime_core_esm_bundler();
function useAgentAssistantCredentialHelp() {
	const route = useRoute();
	const ready = useInstanceAiReady();
	const isAgentUi = computed(() => route?.name === "AgentBuilderView" || route?.name === "AgentPreviewView");
	function getCredentialHelp() {
		if (!ready.value || !isAgentUi.value) return void 0;
		const { projectId, agentId } = route.params;
		if (typeof projectId !== "string" || typeof agentId !== "string") return void 0;
		return async (credential) => {
			const request = {
				projectId,
				agentId,
				credential
			};
			agentsEventBus.emit("credentialHelpRequested", request);
			return await request.handle?.() ?? false;
		};
	}
	return {
		isAgentUi,
		getCredentialHelp
	};
}
export { useAgentAssistantCredentialHelp as t };

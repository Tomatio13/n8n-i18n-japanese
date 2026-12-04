import { Lf as init_reactivity_esm_bundler, Qf as toValue } from "./vendor-A743J4Eq.js";
import { Lt as useInstanceAiHandoff, Wm as useProjectsStore, _t as buildInstanceAiCredentialQuestion, gt as buildInstanceAiCredentialHandoffContext, yd as useInstanceAiAvailable } from "./app-YsJu0UWS.js";
import { t as useAgentAssistantCredentialHelp } from "./useAgentAssistantCredentialHelp-BYOkel2_.js";
// src/features/ai/instanceAi/composables/useInstanceAiCredentialHelp.ts
init_reactivity_esm_bundler();
/**
* Credential setup-help handler for surfaces with no workflow-editor context
* (credentials list, its new-credential dialog, the setup cards' modal): opens
* Instance AI in a new tab and keeps the credential modal open. Returns a
* factory so the project resolves at click time; undefined when Instance AI
* is unavailable, which keeps the help button hidden.
*/
function useInstanceAiCredentialHelp(options = {}) {
	const projectsStore = useProjectsStore();
	const instanceAiAvailable = useInstanceAiAvailable();
	const { startThread } = useInstanceAiHandoff();
	const { isAgentUi, getCredentialHelp } = useAgentAssistantCredentialHelp();
	return () => {
		if (isAgentUi.value) {
			const agentHelp = getCredentialHelp();
			if (!agentHelp) return void 0;
			return async (credential) => {
				const serviceName = toValue(options.serviceName);
				return await agentHelp(serviceName ? {
					...credential,
					displayName: serviceName
				} : credential);
			};
		}
		if (!instanceAiAvailable.value) return void 0;
		return async (credential) => {
			const serviceName = toValue(options.serviceName);
			const subject = serviceName ? {
				...credential,
				displayName: serviceName
			} : credential;
			const projectId = toValue(options.projectId) ?? projectsStore.currentProject?.id ?? projectsStore.personalProject?.id;
			if (!projectId) return false;
			await startThread(projectId, buildInstanceAiCredentialQuestion(subject), {
				kind: "prefill",
				prefillType: "handoff_credential_setup"
			}, {
				source: options.source ?? "credentials_list",
				origin: "internal"
			}, void 0, void 0, {
				newTab: true,
				context: buildInstanceAiCredentialHandoffContext(subject)
			});
			return false;
		};
	};
}
export { useInstanceAiCredentialHelp as t };

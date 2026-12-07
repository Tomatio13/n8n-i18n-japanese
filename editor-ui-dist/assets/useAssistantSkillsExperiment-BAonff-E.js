import { Vd as computed, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { Qy as usePostHog, eC as ASSISTANT_SKILLS_EXPERIMENT } from "./app-DQmClAju.js";
// src/experiments/assistantSkills/useAssistantSkillsExperiment.ts
init_runtime_core_esm_bundler();
function useAssistantSkillsExperiment() {
	const posthog = usePostHog();
	return { isEnabled: computed(() => posthog.isFeatureEnabled(ASSISTANT_SKILLS_EXPERIMENT.name)) };
}
export { useAssistantSkillsExperiment as t };

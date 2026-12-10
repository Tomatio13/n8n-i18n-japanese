import { Md as computed, qd as init_runtime_core_esm_bundler } from "./vendor-DPbs-c9m.js";
import { Fw as INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT, kx as usePostHog } from "./app-DW_Ttl3J.js";
// src/experiments/instanceAiCloudBrowser/useInstanceAiCloudBrowserExperiment.ts
init_runtime_core_esm_bundler();
function useInstanceAiCloudBrowserExperiment() {
	const posthog = usePostHog();
	return { isEnabled: computed(() => posthog.isFeatureEnabled(INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT.name)) };
}
export { useInstanceAiCloudBrowserExperiment as t };

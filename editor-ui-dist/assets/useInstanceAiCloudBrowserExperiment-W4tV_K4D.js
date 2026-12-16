import { Yd as computed, uf as init_runtime_core_esm_bundler } from "./vendor-CJkLxfgM.js";
import { IS as usePostHog, WT as INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT } from "./app-vz5MO1ss.js";
// src/experiments/instanceAiCloudBrowser/useInstanceAiCloudBrowserExperiment.ts
init_runtime_core_esm_bundler();
function useInstanceAiCloudBrowserExperiment() {
	const posthog = usePostHog();
	return { isEnabled: computed(() => posthog.isFeatureEnabled(INSTANCE_AI_CLOUD_BROWSER_EXPERIMENT.name)) };
}
export { useInstanceAiCloudBrowserExperiment as t };

import { bf as watch, if as onUnmounted, qd as init_runtime_core_esm_bundler, rf as onMounted, sd as useDebounceFn } from "./vendor-BW7FdCp6.js";
import { Ax as getDebounceTime, mT as DEBOUNCE_TIME } from "./app-BHo1BH9q.js";
// src/app/composables/useActivityDetection.ts
init_runtime_core_esm_bundler();
function useActivityDetection(store) {
	const recordActivity = useDebounceFn(() => {
		store.recordActivity();
	}, getDebounceTime(DEBOUNCE_TIME.COLLABORATION.ACTIVITY));
	const events = [
		"mousedown",
		"keydown",
		"touchstart"
	];
	const attachListeners = () => {
		events.forEach((event) => {
			document.addEventListener(event, recordActivity, { passive: true });
		});
	};
	const detachListeners = () => {
		events.forEach((event) => {
			document.removeEventListener(event, recordActivity);
		});
	};
	watch(() => store.isCurrentTabWriter, (isWriter) => {
		if (isWriter) attachListeners();
		else detachListeners();
	});
	onMounted(() => {
		if (store.isCurrentTabWriter) attachListeners();
	});
	onUnmounted(() => {
		detachListeners();
	});
	return { recordActivity };
}
export { useActivityDetection as t };

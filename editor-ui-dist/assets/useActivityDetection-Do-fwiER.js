import { ff as onMounted, gd as useDebounceFn, kf as watch, nf as init_runtime_core_esm_bundler, pf as onUnmounted } from "./vendor-A743J4Eq.js";
import { $y as getDebounceTime, FC as DEBOUNCE_TIME } from "./app-DB9oG4xh.js";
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

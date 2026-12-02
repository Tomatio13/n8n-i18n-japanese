import { Gf as ref, Lf as init_reactivity_esm_bundler, Qf as toValue } from "./vendor-A743J4Eq.js";
import { CP as useI18n, KC as useToast, qr as useAgentPermissions, tw as useRootStore } from "./app-DB9oG4xh.js";
import { r as stopSession } from "./agentSessions.store-CbR_-fMi.js";
// src/features/agents/utils/thread-title.ts
/** Cap the inline preview so a paragraph-long first message doesn't blow up dropdown rows. */
var PREVIEW_MAX_CHARS = 60;
function previewFromFirstMessage(text) {
	const trimmed = text.replace(/\s+/g, " ").trim();
	if (!trimmed) return "";
	if (trimmed.length <= PREVIEW_MAX_CHARS) return trimmed;
	return `${trimmed.slice(0, 59).trimEnd()}…`;
}
/**
* Display title for a chat thread, in fallback order:
*
* 1. `title` — LLM-generated summary, set after the first turn completes.
* 2. `firstMessage` preview — what the user actually typed, available as soon
*    as the thread is persisted. Distinguishes untitled sessions in lists.
* 3. `fallbackLabel` — the i18n "New chat" string for empty / brand-new sessions.
*/
function formatThreadTitle(thread, fallbackLabel) {
	if (thread.title) return thread.title;
	if (thread.firstMessage) {
		const preview = previewFromFirstMessage(thread.firstMessage);
		if (preview) return preview;
	}
	return fallbackLabel;
}
function useThreadTitle() {
	const i18n = useI18n();
	return (thread) => formatThreadTitle(thread, i18n.baseText("agents.builder.chat.newChat.label"));
}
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
export { useThreadTitle as n, useAgentSessionStop as t };

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantAutoApprovalStep-C0CbIex-.js","assets/vendor-DPbs-c9m.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-DW_Ttl3J.js","assets/app-ajnBujq1.css","assets/AssistantAutoApprovalStep-C37ow8aH.css"])))=>i.map(i=>d[i]);
import { Vd as defineAsyncComponent, qd as init_runtime_core_esm_bundler } from "./vendor-DPbs-c9m.js";
import { E_ as HOST_EVENT_PLACEMENT, UM as autoApprovalPayloadSchema, jI as __vitePreload } from "./app-DW_Ttl3J.js";
// src/features/ai/instanceAi/assistantAgent/assistantAutoApproval.ts
init_runtime_core_esm_bundler();
function parseAssistantAutoApproval(event) {
	if (event.name !== "auto-approval") return void 0;
	const parsed = autoApprovalPayloadSchema.safeParse(event.payload);
	return parsed.success ? parsed.data : void 0;
}
/** Shows each action that Auto mode ran without a card right before the step of its call. */
var assistantAutoApprovalExtension = {
	key: "assistant_auto_approval",
	matchHostEvent: (event) => parseAssistantAutoApproval(event) !== void 0,
	hostEventComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantAutoApprovalStep-C0CbIex-.js"), __vite__mapDeps([0,1,2,3,4,5,6]))),
	hostEventPlacement: HOST_EVENT_PLACEMENT.TOOL_CALL,
	hostEventToolCallId: (event) => parseAssistantAutoApproval(event)?.toolCallId
};
// src/features/ai/instanceAi/autoApproval.ts
/** Card messages can carry a preview after the first line. The label keeps the first line. */
function autoApprovalLabel(i18n, approval) {
	return i18n.baseText("instanceAi.autoApproval.label", { interpolate: { action: approval.message.split("\n")[0].trim() } });
}
/** The judge explains its own decision. The low-risk rule has one fixed reason. */
function autoApprovalReason(i18n, approval) {
	return approval.decidedBy === "rule" ? i18n.baseText("instanceAi.autoApproval.lowRisk") : approval.reason;
}
export { parseAssistantAutoApproval as i, autoApprovalReason as n, assistantAutoApprovalExtension as r, autoApprovalLabel as t };

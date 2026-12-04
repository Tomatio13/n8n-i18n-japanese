const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantConfirmationCard-DJQqhF94.js","assets/vendor-A743J4Eq.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-YsJu0UWS.js","assets/app-CjKNC9Wr.css","assets/ApprovalAskReason-BTxQv0b_.js","assets/ApprovalAskReason-91rvoBEh.css","assets/InstanceAiWorkflowSetup-CT9gXmQ1.js","assets/AgentPersonalisationIcon-Dv8zKgeA.js","assets/AgentPersonalisationIcon-BBonwVeH.css","assets/toolDisplayName-BWwFDZEM.js","assets/CredentialsDropdown-Dmn5lvgg.js","assets/CredentialsDropdown-TDtMaTo5.css","assets/AgentCredentialSelect-DswQQg_t.js","assets/AgentCredentialSelect-FnlrPUIH.css","assets/useAgentProjectBreadcrumb-oR2IU-Xm.js","assets/agents.eventBus-Qdc01ucC.js","assets/FreeAiCreditsCallout-Dh8Ct_RO.js","assets/useFreeAiCredits-Cmoua0Nv.js","assets/AgentModal-Rqy6I1be.js","assets/AgentModal-fyGPe6v6.css","assets/ToolCredentialPicker-C0B2ojyH.js","assets/ToolCredentialPicker-BHbwUT90.css","assets/ToolIcon-BJtlbovX.js","assets/ToolIcon-BjwIJ6B5.css","assets/useAgentConfirmationModal-DlHOgwxD.js","assets/mcpRegistryIcon-cQE0ay-Q.js","assets/AgentFormSettingRow-COClemRt.js","assets/AgentFormSettingRow-B-ehOR7Z.css","assets/useCredentialTypesLoad-I9NyK4x3.js","assets/instanceAiMcp.store-Dnmy2jJE.js","assets/mcpRegistry.api-f1-1aFIA.js","assets/useMcpServerConnect-D2nVb685.js","assets/useBrowserUseConnection-CfpQjqHg.js","assets/useExtensionDirectConnect-BezI0sM_.js","assets/templatedAuth.utils-CY5_v8by.js","assets/useInstanceAiCredentialHelp-Krph0LwS.js","assets/useAgentAssistantCredentialHelp-BYOkel2_.js","assets/InstanceAiWorkflowSetup-MLVOpQWN.css","assets/AssistantConfirmationCard-C4Bygo-I.css"])))=>i.map(i=>d[i]);
import { $a as objectType, Ep as toDisplayString, Gd as createElementBlock, Hd as createBaseVNode, Jd as createTextVNode, Ld as Fragment, Lf as init_reactivity_esm_bundler, Ud as createBlock, Xd as defineAsyncComponent, Yd as createVNode, Zd as defineComponent, _f as renderList, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, no as stringType, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { CP as useI18n, Hj as isRecord, hD as confirmationRequestPayloadSchema, lP as N8nText_default, mP as _plugin_vue_export_helper_default, rg as TOOL_CALL_STATE, xD as instanceAiConfirmationSeveritySchema, yP as __vitePreload } from "./app-YsJu0UWS.js";
// src/features/ai/instanceAi/assistantAgent/assistantConfirmation.ts
init_runtime_core_esm_bundler();
/**
* Key of the n8n Assistant confirmation card. The Assistant suspends many tools
* with the same confirmation payload, so the card matches the payload shape,
* not the tool name.
*/
var ASSISTANT_CONFIRMATION_KEY = "assistant_confirmation";
/**
* Every Assistant tool suspends with these fields, and no other tool sends a
* `requestId`. `severity` is any string here, so a value that this editor does
* not know yet still renders the fallback card.
*/
var assistantSuspendSchema = objectType({
	requestId: stringType(),
	message: stringType(),
	severity: stringType()
}).passthrough();
var lenientConfirmationSchema = confirmationRequestPayloadSchema.partial().passthrough();
/**
* Parses a suspend payload as an Assistant confirmation. Returns `undefined`
* for the payloads of other tools, such as the generic approval, so they keep
* their own cards.
*/
function parseAssistantConfirmationInput(value) {
	const suspend = assistantSuspendSchema.safeParse(value);
	if (!suspend.success) return void 0;
	const payload = suspend.data;
	const { requestId, message } = payload;
	const parsed = lenientConfirmationSchema.safeParse(payload);
	if (parsed.success) return {
		...parsed.data,
		requestId,
		message
	};
	const severity = instanceAiConfirmationSeveritySchema.safeParse(payload.severity);
	const blocksAlwaysAllow = payload.targetApproval !== void 0 || payload.credentialDestination !== void 0;
	return {
		requestId,
		message,
		severity: severity.success && !blocksAlwaysAllow ? severity.data : "destructive",
		...typeof payload.toolName === "string" ? { toolName: payload.toolName } : {}
	};
}
function parseAssistantToolCall(toolCall) {
	const input = parseAssistantConfirmationInput(toolCall.suspendPayload);
	if (!input) return void 0;
	return {
		...input,
		toolName: input.toolName ?? toolCall.tool,
		args: input.args ?? (isRecord(toolCall.input) ? toolCall.input : {})
	};
}
/** The Assistant confirmation cards in the agents chat of the Assistant agent. */
var assistantConfirmationExtension = {
	key: ASSISTANT_CONFIRMATION_KEY,
	parse: parseAssistantToolCall,
	component: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantConfirmationCard-DJQqhF94.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40]))),
	getProps: (input) => ({ input })
};
// src/features/ai/instanceAi/assistantAgent/assistantAnsweredQuestions.ts
init_runtime_core_esm_bundler();
/** The questions that a call asked the user, or `undefined` for every other call. */
function getAskedQuestions(toolCall) {
	const input = parseAssistantConfirmationInput(toolCall.suspendPayload);
	return input?.inputType === "questions" && input.questions?.length ? input.questions : void 0;
}
/**
* A call of the current Assistant chat in the shape of the Agents chat, so
* both chats render the same summary.
*/
function toAnsweredQuestionsToolCall(toolCall) {
	return {
		tool: toolCall.toolName,
		toolCallId: toolCall.toolCallId,
		state: TOOL_CALL_STATE.DONE,
		suspendPayload: toolCall.confirmation,
		output: toolCall.result
	};
}
/**
* Shows the questions and the answers of the user in place of the tool step,
* so the answers stay visible after the questions card closes.
*/
var assistantAnsweredQuestionsExtension = {
	key: "assistant_answered_questions",
	matchToolResult: (toolCall) => getAskedQuestions(toolCall) !== void 0,
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AnsweredQuestions-DZI8o9KE.js"), []))
};
// src/features/ai/instanceAi/components/AnsweredQuestions.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var AnsweredQuestions_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AnsweredQuestions",
	props: { toolCall: {} },
	setup(__props) {
		/**
		* AnsweredQuestions.vue
		*
		* Read-only display of answered questions. Shown inline in the timeline
		* after the user submits answers via the questions wizard.
		* Styled to match the AI builder's UserAnswersMessage.
		*/
		const props = __props;
		const i18n = useI18n();
		function getAnswers() {
			const questions = getAskedQuestions(props.toolCall) ?? [];
			const rawAnswers = props.toolCall.output?.answers ?? [];
			return questions.map((q) => {
				const a = rawAnswers.find((ans) => ans.questionId === q.id);
				if (!a || a.skipped) return {
					question: q.question,
					answer: "",
					skipped: true
				};
				const parts = [];
				if (Array.isArray(a.selectedOptions) && a.selectedOptions.length > 0) parts.push(a.selectedOptions.map((o) => o.split("\n")[0]).join(", "));
				if (typeof a.customText === "string" && a.customText.trim()) parts.push(a.customText.trim());
				return {
					question: q.question,
					answer: parts.join(" — ") || "",
					skipped: parts.length === 0
				};
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.wrapper) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.userBubble),
				"data-test-id": "instance-ai-answered-questions"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(getAnswers(), (item, idx) => {
				return openBlock(), createElementBlock("div", {
					key: idx,
					class: normalizeClass(_ctx.$style.answerItem)
				}, [createVNode(unref(N8nText_default), {
					bold: true,
					size: "large",
					class: normalizeClass(_ctx.$style.question)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.question), 1)]),
					_: 2
				}, 1032, ["class"]), item.skipped ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					class: normalizeClass(_ctx.$style.skipped),
					size: "large"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("aiAssistant.builder.planMode.answers.skipped")), 1)]),
					_: 1
				}, 8, ["class"])) : (openBlock(), createBlock(unref(N8nText_default), {
					key: 1,
					size: "large"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.answer), 1)]),
					_: 2
				}, 1024))], 2);
			}), 128))], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	wrapper: "_wrapper_h78l6_1",
	userBubble: "_userBubble_h78l6_7",
	answerItem: "_answerItem_h78l6_16",
	question: "_question_h78l6_25",
	skipped: "_skipped_h78l6_29"
} }]]);
export { assistantConfirmationExtension as i, assistantAnsweredQuestionsExtension as n, toAnsweredQuestionsToolCall as r, AnsweredQuestions_default as t };

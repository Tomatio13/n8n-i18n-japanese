import { $f as init_shared_esm_bundler, Bd as createVNode, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Id as createElementBlock, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { PI as useI18n, TI as _plugin_vue_export_helper_default, bI as N8nText_default } from "./app-SEEofTu-.js";
// src/app/composables/useApprovalCardLabels.ts
init_runtime_core_esm_bundler();
function useApprovalCardLabels() {
	const i18n = useI18n();
	return computed(() => ({
		alwaysAllow: i18n.baseText("instanceAi.confirmation.alwaysAllow"),
		alwaysAllowSuffix: i18n.baseText("instanceAi.confirmation.alwaysAllowSuffix"),
		allowOnce: i18n.baseText("instanceAi.confirmation.approve"),
		deny: i18n.baseText("instanceAi.confirmation.deny"),
		allowed: i18n.baseText("instanceAi.confirmation.approved"),
		denied: i18n.baseText("instanceAi.confirmation.denied"),
		args: i18n.baseText("instanceAi.toolCall.input")
	}));
}
// src/features/ai/shared/components/ApprovalAskReason.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var ApprovalAskReason_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ApprovalAskReason",
	props: {
		reason: {},
		description: {}
	},
	setup(__props) {
		/**
		* The details of an approval card that the "Approve for me" mode showed: the
		* description of the action, then why the review asked.
		*/
		const props = __props;
		const i18n = useI18n();
		/** The judge explains its own decision. Each fixed cause has one text. */
		const reasonText = computed(() => {
			switch (props.reason.kind) {
				case "judge": return props.reason.text;
				case "always-ask": return i18n.baseText("instanceAi.approvalAskReason.alwaysAsk");
				case "too-long": return i18n.baseText("instanceAi.approvalAskReason.tooLong");
				case "judge-failed": return i18n.baseText("instanceAi.approvalAskReason.judgeFailed");
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [__props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				step: "sm",
				class: normalizeClass(_ctx.$style.description)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), createVNode(unref(N8nText_default), {
				tag: "p",
				step: "sm",
				color: "text-light",
				class: normalizeClass(_ctx.$style.reason),
				"data-test-id": "approval-ask-reason"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(reasonText.value), 1)]),
				_: 1
			}, 8, ["class"])]);
		};
	}
}), [["__cssModules", { "$style": {
	description: "_description_ew9qy_2",
	reason: "_reason_ew9qy_6"
} }]]);
export { useApprovalCardLabels as n, ApprovalAskReason_default as t };

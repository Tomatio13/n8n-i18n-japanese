import { $f as init_shared_esm_bundler, Bd as createVNode, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Id as createElementBlock, Md as computed, Od as Fragment, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, cf as renderList, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-DPbs-c9m.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, fo as ASSISTANT_AGENT_ID, xI as N8nText_default } from "./app-DW_Ttl3J.js";
import { n as AgentChatMessageAttachments_default } from "./tool-output-files-C_3IxdQj.js";
import { n as getShareErrors, r as getSharedFiles } from "./assistantSharedFiles-c8fp0ksi.js";
// src/features/ai/instanceAi/assistantAgent/AssistantSharedFiles.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantSharedFiles_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantSharedFiles",
	props: { toolCall: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const files = computed(() => getSharedFiles(props.toolCall));
		const errors = computed(() => getShareErrors(props.toolCall));
		return (_ctx, _cache) => {
			return files.value.length ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.sharedFiles),
				"data-testid": "assistant-shared-files"
			}, [createVNode(AgentChatMessageAttachments_default, {
				attachments: files.value,
				"project-id": "",
				"agent-id": unref(ASSISTANT_AGENT_ID)
			}, null, 8, ["attachments", "agent-id"]), (openBlock(true), createElementBlock(Fragment, null, renderList(errors.value, (failure, index) => {
				return openBlock(), createBlock(unref(N8nText_default), {
					key: `${failure.path}-${index}`,
					tag: "div",
					size: "small",
					color: "danger",
					title: failure.error,
					"data-testid": "assistant-shared-files-error"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.assistantAgent.sharedFiles.failed", { interpolate: { path: failure.path } })), 1)]),
					_: 2
				}, 1032, ["title"]);
			}), 128))], 2)) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { sharedFiles: "_sharedFiles_l03ih_1" } }]]);
export { AssistantSharedFiles_default as default };

import { Ep as toDisplayString, Gd as createElementBlock, Jd as createTextVNode, Ld as Fragment, Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Yd as createVNode, Zd as defineComponent, _f as renderList, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { CP as useI18n, lP as N8nText_default, mP as _plugin_vue_export_helper_default, ra as ASSISTANT_AGENT_ID } from "./app-DQmClAju.js";
import { n as AgentChatMessageAttachments_default } from "./tool-output-files-CjVsHg9g.js";
import { n as getShareErrors, r as getSharedFiles } from "./assistantSharedFiles-BaX_EhC7.js";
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

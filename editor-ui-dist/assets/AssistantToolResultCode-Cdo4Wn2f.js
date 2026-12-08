import { $f as init_shared_esm_bundler, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { PI as useI18n, TI as _plugin_vue_export_helper_default, WF as CodeBlock_default } from "./app-BHo1BH9q.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-Cw5weTgp.js";
import { t as ToolDataViews_default } from "./ToolDataViews-WXOKlzQN.js";
import { n as getAssistantToolCallCode } from "./assistantCodeToolResults-C2-ZbOAy.js";
// src/features/ai/instanceAi/assistantAgent/AssistantToolResultCode.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantToolResultCode_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantToolResultCode",
	props: {
		toolCall: {},
		label: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const code = computed(() => getAssistantToolCallCode(props.toolCall));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataViews_default, {
				label: __props.label,
				value: __props.toolCall.output,
				"view-label": unref(i18n).baseText("instanceAi.toolResult.view.code"),
				"data-test-id": "assistant-tool-result-code"
			}, {
				default: withCtx(() => [code.value ? (openBlock(), createBlock(unref(CodeBlock_default), {
					key: 0,
					code: code.value,
					language: "typescript",
					class: normalizeClass(_ctx.$style.code)
				}, null, 8, ["code", "class"])) : (openBlock(), createBlock(ToolDataBlock_default, {
					key: 1,
					value: __props.toolCall.output
				}, null, 8, ["value"]))]),
				_: 1
			}, 8, [
				"label",
				"value",
				"view-label"
			]);
		};
	}
}), [["__cssModules", { "$style": { code: "_code_1yw2r_2" } }]]);
export { AssistantToolResultCode_default as default };

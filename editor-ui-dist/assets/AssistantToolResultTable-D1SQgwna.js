import { $f as init_shared_esm_bundler, Bd as createVNode, Gf as unref, Hd as defineComponent, Md as computed, Nd as createBaseVNode, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { PI as useI18n, TI as _plugin_vue_export_helper_default } from "./app-BHo1BH9q.js";
import { t as ToolDataViews_default } from "./ToolDataViews-WXOKlzQN.js";
import { r as ToolResultTable_default, t as extractTableRows } from "./toolResultTable-JU_0UdUa.js";
// src/features/ai/instanceAi/assistantAgent/AssistantToolResultTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AssistantToolResultTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AssistantToolResultTable",
	props: {
		toolCall: {},
		label: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const rows = computed(() => extractTableRows(props.toolCall.output) ?? []);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataViews_default, {
				label: __props.label,
				value: __props.toolCall.output,
				"view-label": unref(i18n).baseText("instanceAi.toolResult.view.table"),
				"data-test-id": "assistant-tool-result-table"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.table) }, [createVNode(ToolResultTable_default, { rows: rows.value }, null, 8, ["rows"])], 2)]),
				_: 1
			}, 8, [
				"label",
				"value",
				"view-label"
			]);
		};
	}
}), [["__cssModules", { "$style": { table: "_table_147k8_2" } }]]);
export { AssistantToolResultTable_default as default };

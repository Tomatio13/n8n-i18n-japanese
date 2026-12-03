import { Gf as ref, Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Yd as createVNode, Zd as defineComponent, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, vf as renderSlot } from "./vendor-A743J4Eq.js";
import { CP as useI18n, yM as N8nSegmentControl_default } from "./app-DB9oG4xh.js";
import { t as ToolDataBlock_default } from "./ToolDataBlock-Cm4HE5lB.js";
import { t as ToolDataSection_default } from "./ToolDataSection-CMTGWGY0.js";
// src/features/ai/shared/components/ToolDataBlock/ToolDataViews.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/shared/components/ToolDataBlock/ToolDataViews.vue
var ToolDataViews_default = /* @__PURE__ */ defineComponent({
	__name: "ToolDataViews",
	props: {
		label: {},
		value: {},
		viewLabel: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const view = ref("formatted");
		const viewOptions = computed(() => [{
			label: props.viewLabel,
			value: "formatted"
		}, {
			label: i18n.baseText("ai.toolData.view.json"),
			value: "json"
		}]);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ToolDataSection_default, { label: __props.label }, {
				actions: withCtx(() => [createVNode(unref(N8nSegmentControl_default), {
					modelValue: view.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => view.value = $event),
					options: viewOptions.value,
					size: "mini",
					"data-test-id": "ai-tool-data-view-switch"
				}, null, 8, ["modelValue", "options"])]),
				default: withCtx(() => [view.value === "formatted" ? renderSlot(_ctx.$slots, "default", { key: 0 }) : (openBlock(), createBlock(ToolDataBlock_default, {
					key: 1,
					value: __props.value
				}, null, 8, ["value"]))]),
				_: 3
			}, 8, ["label"]);
		};
	}
});
export { ToolDataViews_default as t };

import { Ep as toDisplayString, Gd as createElementBlock, Hd as createBaseVNode, Zd as defineComponent, cp as init_shared_esm_bundler, hf as openBlock, nf as init_runtime_core_esm_bundler, vf as renderSlot, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { mP as _plugin_vue_export_helper_default } from "./app-DB9oG4xh.js";
// src/features/ai/shared/components/ToolDataBlock/ToolDataSection.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler();
var ToolDataSection_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ToolDataSection",
	props: { label: {} },
	setup(__props) {
		/**
		* One labelled part of a tool step, such as its input or its output. The
		* `actions` slot puts controls at the right end of the label row.
		*/
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.section) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.header) }, [createBaseVNode("span", { class: normalizeClass(_ctx.$style.label) }, toDisplayString(__props.label), 3), renderSlot(_ctx.$slots, "actions")], 2), renderSlot(_ctx.$slots, "default")], 2);
		};
	}
}), [["__cssModules", { "$style": {
	section: "_section_1u54t_2",
	header: "_header_1u54t_10",
	label: "_label_1u54t_18"
} }]]);
export { ToolDataSection_default as t };

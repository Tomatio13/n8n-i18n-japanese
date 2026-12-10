import { $f as init_shared_esm_bundler, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-DPbs-c9m.js";
import { EI as _plugin_vue_export_helper_default, FI as useI18n, xI as N8nText_default } from "./app-DW_Ttl3J.js";
// src/app/components/CharacterCount.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var CharacterCount_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CharacterCount",
	props: {
		value: {},
		max: {},
		showWhenEmpty: { type: Boolean }
	},
	setup(__props) {
		const i18n = useI18n();
		return (_ctx, _cache) => {
			return __props.value || __props.showWhenEmpty ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				size: "xsmall",
				color: "text-light",
				class: normalizeClass(_ctx.$style.characterCount)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.characterCount", { interpolate: {
					count: String(__props.value.length),
					max: String(__props.max)
				} })), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { characterCount: "_characterCount_alw37_1" } }]]);
export { CharacterCount_default as t };

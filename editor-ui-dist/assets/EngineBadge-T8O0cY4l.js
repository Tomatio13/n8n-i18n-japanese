import { $f as init_shared_esm_bundler, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { FT as useSettingsStore, PI as useI18n, TI as _plugin_vue_export_helper_default, nI as N8nBadge_default } from "./app-BHo1BH9q.js";
// src/app/components/EngineBadge.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var EngineBadge_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "EngineBadge",
	props: {
		engine: {},
		size: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const settingsStore = useSettingsStore();
		const label = computed(() => i18n.baseText("generic.engine", { interpolate: { engine: props.engine } }));
		return (_ctx, _cache) => {
			return unref(settingsStore).isEngineV2Enabled ? (openBlock(), createBlock(unref(N8nBadge_default), {
				key: 0,
				size: props.size,
				class: normalizeClass(_ctx.$style.badge)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(label.value), 1)]),
				_: 1
			}, 8, ["size", "class"])) : createCommentVNode("", true);
		};
	}
}), [["__cssModules", { "$style": { badge: "_badge_r5fzu_1" } }]]);
export { EngineBadge_default as t };

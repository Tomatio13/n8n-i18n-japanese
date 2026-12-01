import { Ep as toDisplayString, Jd as createTextVNode, Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Zd as defineComponent, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { CP as useI18n, ew as useSettingsStore, mP as _plugin_vue_export_helper_default, qN as N8nBadge_default } from "./app-DB9oG4xh.js";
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

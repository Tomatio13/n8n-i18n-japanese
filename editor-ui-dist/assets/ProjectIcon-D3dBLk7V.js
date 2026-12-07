import { Ep as toDisplayString, Gd as createElementBlock, Jd as createTextVNode, Lf as init_reactivity_esm_bundler, Ud as createBlock, Wd as createCommentVNode, Zd as defineComponent, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { lP as N8nText_default, mP as _plugin_vue_export_helper_default, pP as N8nIcon_default } from "./app-DQmClAju.js";
// src/features/collaboration/projects/components/ProjectIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var ProjectIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "ProjectIcon",
	props: {
		icon: {},
		size: { default: "medium" },
		round: {
			type: Boolean,
			default: false
		},
		borderLess: {
			type: Boolean,
			default: false
		},
		color: { default: "text-base" }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([
				_ctx.$style.container,
				_ctx.$style[props.size],
				{
					[_ctx.$style.round]: props.round,
					[_ctx.$style.borderless]: props.borderLess
				}
			]) }, [__props.icon.type === "icon" ? (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 0,
				icon: __props.icon.value,
				class: normalizeClass(_ctx.$style.icon),
				color: __props.icon.color ?? __props.color
			}, null, 8, [
				"icon",
				"class",
				"color"
			])) : __props.icon.type === "emoji" ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 1,
				color: "text-light",
				class: normalizeClass(_ctx.$style.emoji)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.icon.value), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_nhfjm_1",
	round: "_round_nhfjm_8",
	borderless: "_borderless_nhfjm_11",
	mini: "_mini_nhfjm_15",
	icon: "_icon_nhfjm_19",
	emoji: "_emoji_nhfjm_22",
	small: "_small_nhfjm_26",
	medium: "_medium_nhfjm_34",
	large: "_large_nhfjm_42"
} }]]);
export { ProjectIcon_default as t };

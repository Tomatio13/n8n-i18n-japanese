import { $f as init_shared_esm_bundler, Bd as createVNode, Gf as unref, Hd as defineComponent, Md as computed, Nd as createBaseVNode, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, Zd as mergeProps, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { KN as Dialog_default, PI as useI18n, SI as N8nButton_default, TI as _plugin_vue_export_helper_default, UN as DialogFooter_default, WN as DialogBody_default, Yv as useUIStore, bI as N8nText_default, hF as N8nLink_default } from "./app-SEEofTu-.js";
// src/features/execution/executions/components/DebugPaywallModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DebugPaywallModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "DebugPaywallModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), mergeProps(_ctx.$attrs, {
				open: modalOpen.value,
				size: "medium",
				header: props.data.title,
				"onUpdate:open": onDialogOpenUpdate
			}), {
				default: withCtx(() => [createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(unref(N8nText_default), null, {
						default: withCtx(() => [
							createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.content")) + " ", 1),
							_cache[0] || (_cache[0] = createBaseVNode("br", null, null, -1)),
							_cache[1] || (_cache[1] = createBaseVNode("br", null, null, -1)),
							createTextVNode(" " + toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.subContent")) + " ", 1),
							createVNode(unref(N8nLink_default), {
								to: unref(i18n).baseText("executionsList.debug.paywall.link.url"),
								"new-window": ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("executionsList.debug.paywall.link.text")), 1)]),
								_: 1
							}, 8, ["to"])
						]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.footer) }, [createVNode(unref(N8nButton_default), { onClick: props.data.footerButtonAction }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("generic.seePlans")), 1)]),
						_: 1
					}, 8, ["onClick"])], 2)]),
					_: 1
				})]),
				_: 1
			}, 16, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": { footer: "_footer_dpaca_1" } }]]);
export { DebugPaywallModal_default as default };

import { $f as init_shared_esm_bundler, Bd as createVNode, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { JN as DialogHeader_default, KN as Dialog_default, PI as useI18n, WN as DialogBody_default, Yv as useUIStore, qN as DialogTitle_default } from "./app-SEEofTu-.js";
import { t as BrowserUseSetupContent_default } from "./BrowserUseSetupContent-C2aWZ4vh.js";
// src/features/ai/instanceAi/components/modals/BrowserUseSetupModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
// src/features/ai/instanceAi/components/modals/BrowserUseSetupModal.vue
var BrowserUseSetupModal_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "BrowserUseSetupModal",
	props: { modalName: {} },
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		async function closeDialog() {
			uiStore.closeModal(props.modalName);
		}
		function onDialogOpenUpdate(open) {
			if (!open) closeDialog();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: modalOpen.value,
				size: "large",
				"onUpdate:open": onDialogOpenUpdate
			}, {
				default: withCtx(() => [createVNode(unref(DialogHeader_default), null, {
					default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("instanceAi.browserUse.modal.title")), 1)]),
						_: 1
					})]),
					_: 1
				}), createVNode(unref(DialogBody_default), null, {
					default: withCtx(() => [createVNode(BrowserUseSetupContent_default, {
						"auto-connect": "",
						onClose: closeDialog
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
});
export { BrowserUseSetupModal_default as default };

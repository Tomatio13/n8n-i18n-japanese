import { $f as init_shared_esm_bundler, Bd as createVNode, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Id as createElementBlock, If as ref, Md as computed, Nd as createBaseVNode, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, zd as createTextVNode } from "./vendor-DPbs-c9m.js";
import { CI as N8nButton_default, EI as _plugin_vue_export_helper_default, TI as N8nIcon_default, Yv as useUIStore, xI as N8nText_default } from "./app-DW_Ttl3J.js";
import { t as AgentModal_default } from "./AgentModal-xcbWv3Z1.js";
// src/features/agents/components/AgentConfirmationModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var AgentConfirmationModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentConfirmationModal",
	props: {
		modalName: {},
		data: {}
	},
	setup(__props) {
		const props = __props;
		const uiStore = useUIStore();
		const modalOpen = computed(() => uiStore.modalsById[props.modalName]?.open === true);
		const submitting = ref(false);
		function closeModal() {
			uiStore.closeModal(props.modalName);
		}
		async function onCancel() {
			await props.data.onCancel?.();
			closeModal();
		}
		async function onConfirm() {
			submitting.value = true;
			try {
				if (await props.data.onConfirm?.() !== false) closeModal();
			} catch {} finally {
				submitting.value = false;
			}
		}
		async function onOpenChange(open) {
			if (open) return;
			if (await props.data.onClose?.() !== false) closeModal();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(AgentModal_default, {
				open: modalOpen.value,
				title: props.data.title,
				busy: submitting.value,
				"show-cancel": false,
				size: "large",
				"data-testid": "agent-confirmation-modal",
				"onUpdate:open": onOpenChange
			}, {
				footerActions: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "outline",
					size: "medium",
					disabled: submitting.value,
					onClick: onCancel
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.data.cancelButtonText), 1)]),
					_: 1
				}, 8, ["disabled"]), createVNode(unref(N8nButton_default), {
					variant: props.data.isDestructive ? "destructive" : "solid",
					size: "medium",
					loading: submitting.value,
					onClick: onConfirm
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.data.confirmButtonText), 1)]),
					_: 1
				}, 8, ["variant", "loading"])]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(unref(N8nIcon_default), {
					class: normalizeClass(_ctx.$style.icon),
					icon: "triangle-alert",
					color: "warning",
					size: "xlarge"
				}, null, 8, ["class"]), createVNode(unref(N8nText_default), { size: "medium" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.data.description) + " ", 1), props.data.descriptionEmphasis ? (openBlock(), createElementBlock("strong", {
						key: 0,
						class: normalizeClass(_ctx.$style.descriptionEmphasis)
					}, toDisplayString(props.data.descriptionEmphasis), 3)) : createCommentVNode("", true)]),
					_: 1
				})], 2)]),
				_: 1
			}, 8, [
				"open",
				"title",
				"busy"
			]);
		};
	}
}), [["__cssModules", { "$style": {
	content: "_content_ps4kc_1",
	descriptionEmphasis: "_descriptionEmphasis_ps4kc_8",
	icon: "_icon_ps4kc_12"
} }]]);
export { AgentConfirmationModal_default as default };

import { Bd as createVNode, Hd as defineComponent, Ld as createSlots, Md as computed, Pd as createBlock, Sf as withCtx, Vo as useRoute, bf as watch, ef as onBeforeUnmount, of as openBlock, qd as init_runtime_core_esm_bundler, rf as onMounted, uf as resolveComponent } from "./vendor-BW7FdCp6.js";
import { DN as BaseLayout_default, Du as usePushConnectionStore, Ji as useInstanceAiStore, nd as useLogsStore } from "./app-BHo1BH9q.js";
import { t as AppSidebar_default } from "./AppSidebar-D061rsS-.js";
// src/app/layouts/InstanceAiLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
var isLogsPanelOpenInArtifact = false;
// src/app/layouts/InstanceAiLayout.vue
var InstanceAiLayout_default = /* @__PURE__ */ defineComponent({
	__name: "InstanceAiLayout",
	setup(__props) {
		const pushConnectionStore = usePushConnectionStore();
		const logsStore = useLogsStore();
		const route = useRoute();
		const instanceAiStore = useInstanceAiStore();
		const showSidebar = computed(() => !instanceAiStore.isOnboardingChromeHidden(String(route.params.threadId ?? "")));
		logsStore.toggleOpen(isLogsPanelOpenInArtifact);
		watch(() => logsStore.isOpen, (isOpen) => {
			isLogsPanelOpenInArtifact = isOpen;
		}, { flush: "sync" });
		onMounted(() => {
			pushConnectionStore.pushConnect();
		});
		onBeforeUnmount(() => {
			pushConnectionStore.pushDisconnect();
		});
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, createSlots({
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 2
			}, [showSidebar.value ? {
				name: "sidebar",
				fn: withCtx(() => [createVNode(AppSidebar_default)]),
				key: "0"
			} : void 0]), 1024);
		};
	}
});
export { InstanceAiLayout_default as default };

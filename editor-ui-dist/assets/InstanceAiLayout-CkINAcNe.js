import { Kd as createSlots, Ud as createBlock, Vd as computed, Xo as useRoute, Yd as createVNode, Zd as defineComponent, ff as onMounted, hf as openBlock, jf as withCtx, kf as watch, lf as onBeforeUnmount, nf as init_runtime_core_esm_bundler, yf as resolveComponent } from "./vendor-A743J4Eq.js";
import { Yr as useInstanceAiStore, jl as useLogsStore, sl as usePushConnectionStore, vj as BaseLayout_default } from "./app-DQmClAju.js";
import { t as AppSidebar_default } from "./AppSidebar-DS45zfUw.js";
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

import { Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Xo as useRoute, Yd as createVNode, Zd as defineComponent, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { n as ProjectSelfHealingSection_default } from "./src-FGzRak1t.js";
import { t as PageViewLayout_default } from "./PageViewLayout-t6v892Ms.js";
import { t as ResourcesListSkeleton_default } from "./ResourcesListSkeleton-CZOnQ1m8.js";
import { t as ProjectHeader_default } from "./ProjectHeader-BhCwf8Z8.js";
import { Wm as useProjectsStore } from "./app-YsJu0UWS.js";
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue
var PersonalSelfHealingView_default = /* @__PURE__ */ defineComponent({
	__name: "PersonalSelfHealingView",
	setup(__props) {
		const route = useRoute();
		const projectsStore = useProjectsStore();
		const projectId = computed(() => {
			const id = projectsStore.currentProject?.id;
			return id && id === route.params.projectId ? id : void 0;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PageViewLayout_default, null, {
				header: withCtx(() => [createVNode(ProjectHeader_default, { "main-button": "selfHealing" })]),
				default: withCtx(() => [projectId.value ? (openBlock(), createBlock(unref(ProjectSelfHealingSection_default), {
					key: 0,
					"project-id": projectId.value,
					variant: "personalTab"
				}, {
					loading: withCtx(() => [createVNode(ResourcesListSkeleton_default)]),
					_: 1
				}, 8, ["project-id"])) : (openBlock(), createBlock(ResourcesListSkeleton_default, { key: 1 }))]),
				_: 1
			});
		};
	}
});
export { PersonalSelfHealingView_default as default };

import { Bd as createVNode, Hd as defineComponent, Pd as createBlock, Sf as withCtx, of as openBlock, qd as init_runtime_core_esm_bundler, uf as resolveComponent } from "./vendor-BW7FdCp6.js";
import { DN as BaseLayout_default } from "./app-BHo1BH9q.js";
import { t as AppSidebar_default } from "./AppSidebar-D061rsS-.js";
// src/app/layouts/DefaultLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/layouts/DefaultLayout.vue
var DefaultLayout_default = /* @__PURE__ */ defineComponent({
	__name: "DefaultLayout",
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, {
				sidebar: withCtx(() => [createVNode(AppSidebar_default)]),
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 1
			});
		};
	}
});
export { DefaultLayout_default as default };

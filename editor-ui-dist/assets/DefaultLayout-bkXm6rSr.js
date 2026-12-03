import { Ud as createBlock, Yd as createVNode, Zd as defineComponent, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, yf as resolveComponent } from "./vendor-A743J4Eq.js";
import { vj as BaseLayout_default } from "./app-DB9oG4xh.js";
import { t as AppSidebar_default } from "./AppSidebar-BsoqWxBS.js";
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

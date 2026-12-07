import { Ud as createBlock, Yd as createVNode, Zd as defineComponent, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, yf as resolveComponent } from "./vendor-A743J4Eq.js";
import { vj as BaseLayout_default } from "./app-DQmClAju.js";
// src/app/layouts/AuthLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
// src/app/layouts/AuthLayout.vue
var AuthLayout_default = /* @__PURE__ */ defineComponent({
	__name: "AuthLayout",
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, {
				default: withCtx(() => [createVNode(_component_RouterView)]),
				_: 1
			});
		};
	}
});
export { AuthLayout_default as default };

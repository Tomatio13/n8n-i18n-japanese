import { Bd as createVNode, Hd as defineComponent, Pd as createBlock, Sf as withCtx, of as openBlock, qd as init_runtime_core_esm_bundler, uf as resolveComponent } from "./vendor-BW7FdCp6.js";
import { DN as BaseLayout_default } from "./app-SEEofTu-.js";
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

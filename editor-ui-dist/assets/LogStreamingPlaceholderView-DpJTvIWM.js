import { $f as init_shared_esm_bundler, Bd as createVNode, Gf as unref, Hd as defineComponent, Id as createElementBlock, Nd as createBaseVNode, Of as init_reactivity_esm_bundler, Sf as withCtx, _p as toDisplayString, of as openBlock, qd as init_runtime_core_esm_bundler, rf as onMounted, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { PI as useI18n, SF as N8nHeading_default, jp as useDocumentTitle } from "./app-SEEofTu-.js";
import { t as LogStreamingPaywall_default } from "./LogStreamingPaywall-BzKdcocS.js";
// src/features/integrations/logStreaming.ee/views/LogStreamingPlaceholderView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = { class: "mb-2xl" };
// src/features/integrations/logStreaming.ee/views/LogStreamingPlaceholderView.vue
var LogStreamingPlaceholderView_default = /* @__PURE__ */ defineComponent({
	__name: "LogStreamingPlaceholderView",
	setup(__props) {
		const i18n = useI18n();
		const documentTitle = useDocumentTitle();
		onMounted(() => {
			documentTitle.set(i18n.baseText("settings.log-streaming.heading"));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createBaseVNode("div", _hoisted_1, [createVNode(unref(N8nHeading_default), { size: "2xlarge" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.log-streaming.heading")), 1)]),
				_: 1
			})]), createVNode(LogStreamingPaywall_default)]);
		};
	}
});
export { LogStreamingPlaceholderView_default as default };

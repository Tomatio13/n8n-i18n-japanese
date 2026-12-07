import { Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Zd as defineComponent, ep as unref, hf as openBlock, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { eM as AiActivityStep_default } from "./app-DQmClAju.js";
import { r as parseStatusHostEvent } from "./assistantHostEvents-_f8cCfNX.js";
// src/features/ai/instanceAi/assistantAgent/AssistantStatusHostEvent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantStatusHostEvent.vue
var AssistantStatusHostEvent_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantStatusHostEvent",
	props: { event: {} },
	setup(__props) {
		const props = __props;
		const message = computed(() => parseStatusHostEvent(props.event));
		return (_ctx, _cache) => {
			return message.value ? (openBlock(), createBlock(unref(AiActivityStep_default), {
				key: 0,
				label: message.value,
				"has-content": false,
				"data-test-id": "assistant-agent-status"
			}, null, 8, ["label"])) : createCommentVNode("", true);
		};
	}
});
export { AssistantStatusHostEvent_default as default };

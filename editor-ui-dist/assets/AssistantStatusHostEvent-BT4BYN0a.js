import { Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { lP as AiActivityStep_default } from "./app-SEEofTu-.js";
import { r as parseStatusHostEvent } from "./assistantHostEvents-9VPfcL26.js";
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

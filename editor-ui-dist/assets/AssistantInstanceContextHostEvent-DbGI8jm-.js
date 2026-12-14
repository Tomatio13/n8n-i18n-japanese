import { Fd as createBlock, Id as createCommentVNode, Jd as init_runtime_core_esm_bundler, Kf as unref, Nd as computed, Ud as defineComponent, kf as init_reactivity_esm_bundler, sf as openBlock } from "./vendor-BmMVt6si.js";
import { uP as AiActivityStep_default } from "./app-CYh-YOMu.js";
import { t as useInstanceContextLabel } from "./instanceContextLabels-DdaK5sZw.js";
import { n as parseInstanceContextHostEvent } from "./assistantHostEvents-B2E8Z1mt.js";
// src/features/ai/instanceAi/assistantAgent/AssistantInstanceContextHostEvent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantInstanceContextHostEvent.vue
var AssistantInstanceContextHostEvent_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantInstanceContextHostEvent",
	props: { event: {} },
	setup(__props) {
		const props = __props;
		const { getInstanceContextLabel } = useInstanceContextLabel();
		const label = computed(() => {
			const summary = parseInstanceContextHostEvent(props.event);
			return summary ? getInstanceContextLabel(summary) : "";
		});
		return (_ctx, _cache) => {
			return label.value ? (openBlock(), createBlock(unref(AiActivityStep_default), {
				key: 0,
				label: label.value,
				"has-content": false,
				"data-test-id": "assistant-agent-instance-context"
			}, null, 8, ["label"])) : createCommentVNode("", true);
		};
	}
});
export { AssistantInstanceContextHostEvent_default as default };

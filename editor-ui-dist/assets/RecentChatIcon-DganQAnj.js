import { Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Zd as defineComponent, ep as unref, hf as openBlock, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { pP as N8nIcon_default } from "./app-DQmClAju.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-DKl5bQsv.js";
// src/features/agents/n8nChatPage/components/RecentChatIcon.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/agents/n8nChatPage/components/RecentChatIcon.vue
var RecentChatIcon_default = /* @__PURE__ */ defineComponent({
	__name: "RecentChatIcon",
	props: {
		item: { default: void 0 },
		size: { default: 16 }
	},
	setup(__props) {
		const props = __props;
		const assistantIconSize = computed(() => Math.round(props.size * .75));
		return (_ctx, _cache) => {
			return __props.item?.kind === "assistant" || __props.item?.kind === "assistant-agent" ? (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 0,
				icon: "n8n-assistant",
				size: assistantIconSize.value
			}, null, 8, ["size"])) : __props.item?.kind === "agent" ? (openBlock(), createBlock(AgentPersonalisationIcon_default, {
				key: 1,
				personalisation: __props.item.thread.agent.personalisation,
				size: __props.size
			}, null, 8, ["personalisation", "size"])) : createCommentVNode("", true);
		};
	}
});
export { RecentChatIcon_default as t };

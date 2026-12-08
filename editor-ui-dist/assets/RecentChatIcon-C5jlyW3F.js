import { Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Of as init_reactivity_esm_bundler, Pd as createBlock, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { wI as N8nIcon_default } from "./app-BHo1BH9q.js";
import { t as AgentPersonalisationIcon_default } from "./AgentPersonalisationIcon-DW_kI4QQ.js";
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
		return (_ctx, _cache) => {
			return __props.item?.kind === "assistant" || __props.item?.kind === "assistant-agent" ? (openBlock(), createBlock(unref(N8nIcon_default), {
				key: 0,
				icon: "n8n-assistant",
				size: __props.size
			}, null, 8, ["size"])) : __props.item?.kind === "agent" ? (openBlock(), createBlock(AgentPersonalisationIcon_default, {
				key: 1,
				personalisation: __props.item.thread.agent.personalisation,
				size: __props.size
			}, null, 8, ["personalisation", "size"])) : createCommentVNode("", true);
		};
	}
});
export { RecentChatIcon_default as t };

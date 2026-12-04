const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantToolResultCode-CSTzCV0S.js","assets/vendor-A743J4Eq.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-YsJu0UWS.js","assets/app-CjKNC9Wr.css","assets/ToolDataBlock-D4Ym8ej8.js","assets/ToolDataBlock-BAl44PHS.css","assets/ToolDataViews-CM-SiOK8.js","assets/ToolDataSection-Dnm3rY09.js","assets/ToolDataSection-ahqXVLHm.css","assets/AssistantToolResultCode-DJM_jZFu.css"])))=>i.map(i=>d[i]);
import { CO as unwrapToolCatalogCall, Hj as isRecord, yP as __vitePreload } from "./app-YsJu0UWS.js";
import { Xd as defineAsyncComponent, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import "./ToolDataBlock-D4Ym8ej8.js";
import { t as extractToolCallCode } from "./toolResultCode-D2vZrmID.js";
// src/features/ai/instanceAi/assistantAgent/assistantCodeToolResults.ts
init_runtime_core_esm_bundler();
/**
* The code in the output of an Assistant code tool call, or `undefined` for
* another call, an output without code, or code too long to highlight. The
* default output block shortens long values, so it shows those.
*/
function getAssistantToolCallCode(toolCall) {
	const { toolName, args } = unwrapToolCatalogCall(toolCall.tool, isRecord(toolCall.input) ? toolCall.input : {});
	const code = extractToolCallCode(toolName, args, toolCall.output);
	return code && code.length <= 1e5 ? code : void 0;
}
/** Shows the workflow code and node type definitions of the Assistant tools as highlighted code. */
var assistantCodeToolResultExtension = {
	key: "assistant_tool_result_code",
	matchToolOutput: (toolCall) => getAssistantToolCallCode(toolCall) !== void 0,
	toolOutputComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantToolResultCode-CSTzCV0S.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])))
};
export { getAssistantToolCallCode as n, assistantCodeToolResultExtension as t };

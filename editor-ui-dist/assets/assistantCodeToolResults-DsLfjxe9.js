const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantToolResultCode-Br4k20B1.js","assets/vendor-BmMVt6si.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-CYh-YOMu.js","assets/app-ajnBujq1.css","assets/ToolDataBlock-1PrHlbPt.js","assets/ToolDataBlock-BAl44PHS.css","assets/ToolDataViews-ChRvrYt9.js","assets/ToolDataViews-ahqXVLHm.css","assets/AssistantToolResultCode-DJM_jZFu.css"])))=>i.map(i=>d[i]);
import { QN as isRecord, jI as __vitePreload, nA as unwrapToolCatalogCall } from "./app-CYh-YOMu.js";
import { Hd as defineAsyncComponent, Jd as init_runtime_core_esm_bundler } from "./vendor-BmMVt6si.js";
import "./ToolDataBlock-1PrHlbPt.js";
import { t as extractToolCallCode } from "./toolResultCode-CPuW8Y4-.js";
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
	toolOutputComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantToolResultCode-Br4k20B1.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])))
};
export { getAssistantToolCallCode as n, assistantCodeToolResultExtension as t };

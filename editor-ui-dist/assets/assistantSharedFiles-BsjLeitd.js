const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantSharedFiles-COdNwMg0.js","assets/vendor-A743J4Eq.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-YsJu0UWS.js","assets/app-CjKNC9Wr.css","assets/tool-output-files-B8w-v1ZO.js","assets/tool-output-files-Cgqe-ymM.css","assets/AssistantSharedFiles-phOMNIH5.css"])))=>i.map(i=>d[i]);
import { Hj as isRecord, yP as __vitePreload } from "./app-YsJu0UWS.js";
import { Xd as defineAsyncComponent, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { t as getToolOutputAttachments } from "./tool-output-files-B8w-v1ZO.js";
// src/features/ai/instanceAi/assistantAgent/assistantSharedFiles.ts
init_runtime_core_esm_bundler();
/** The files that a finished `share-files` call gave to the user. */
function getSharedFiles(toolCall) {
	if (toolCall.tool !== "share-files") return [];
	return getToolOutputAttachments(toolCall.output);
}
/** The paths that a finished `share-files` call could not share. */
function getShareErrors(toolCall) {
	if (toolCall.tool !== "share-files") return [];
	const { output } = toolCall;
	if (!isRecord(output) || !Array.isArray(output.errors)) return [];
	return output.errors.filter((entry) => isRecord(entry) && typeof entry.path === "string" && typeof entry.error === "string");
}
/**
* Shows the shared files in the reply in place of the "Share files" step, so
* they stay visible when the tool steps collapse. The paths that failed in the
* same call show under the files, because the step no longer shows them. A call
* that shared no file stays a step, so that its errors show there.
*/
var assistantSharedFilesExtension = {
	key: "assistant_shared_files",
	matchToolResult: (toolCall) => getSharedFiles(toolCall).length > 0,
	resultComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantSharedFiles-COdNwMg0.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8])))
};
export { getShareErrors as n, getSharedFiles as r, assistantSharedFilesExtension as t };

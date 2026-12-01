// src/features/ai/instanceAi/cloudBrowserAgents.ts
/** True when the agent node is a cloud browser sub-agent. The chat does not show its steps. */
function isCloudBrowserAgent(node) {
	return node.kind === "cloud-browser";
}
/** A resource decision raised by the cloud browser agent. It gets its own floating card. */
function isCloudBrowserResourceDecision(item) {
	return item.toolCall.confirmation.inputType === "resource-decision" && isCloudBrowserAgent(item.agentNode);
}
export { isCloudBrowserResourceDecision as n, isCloudBrowserAgent as t };

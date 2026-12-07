import { Zo as useRouter } from "./vendor-A743J4Eq.js";
import { Ju as DATA_TABLE_DETAILS, Yu as DATA_TABLE_VIEW, ag as AGENT_BUILDER_VIEW, ig as AGENTS_LIST_VIEW, qC as VIEWS, uc as APP_DETAIL_VIEW } from "./app-DQmClAju.js";
// src/features/ai/shared/components/ChatMarkdown/ChatResourceLink.utils.ts
var resourceIcons = {
	workflow: "workflow",
	credential: "key",
	"data-table": "table",
	agent: "bot",
	assistant: "message-circle",
	skill: "graduation-cap",
	app: "layout-grid"
};
var INTERNAL_ROUTE_PATTERNS = [
	{
		pattern: /^\/workflow\/([a-zA-Z0-9]+)/,
		type: "workflow"
	},
	{
		pattern: /^\/(?:home\/)?credentials(?:\/|$)/,
		type: "credential"
	},
	{
		pattern: /^\/(?:home\/)?data-?tables(?:\/|$)/,
		type: "data-table"
	},
	{
		pattern: /^\/home\/agents(?:\/|$)/,
		type: "agent"
	},
	{
		pattern: /^\/projects\/[^/]+\/credentials(?:\/|$)/,
		type: "credential"
	},
	{
		pattern: /^\/projects\/[^/]+\/datatables(?:\/|$)/,
		type: "data-table"
	},
	{
		pattern: /^\/projects\/[^/]+\/agents(?:\/|$)/,
		type: "agent"
	},
	{
		pattern: /^\/projects\/[^/]+\/apps(?:\/|$)/,
		type: "app"
	}
];
function getResourceLinkIcon(href, origin = window.location.origin) {
	try {
		const url = new URL(href, origin);
		if (url.protocol !== "http:" && url.protocol !== "https:") return void 0;
		if (url.hostname !== new URL(origin).hostname) return void 0;
		for (const [path, type] of [
			["/workflow", "workflow"],
			["/assistant", "assistant"],
			["/agents", "agent"]
		]) if (`${url.pathname}/`.includes(`${path}/`)) return resourceIcons[type];
	} catch {
		return;
	}
}
function getSameOriginUrl(href) {
	if (!(href.startsWith("/") && !href.startsWith("//")) && !/^[a-z][a-z\d+.-]*:/i.test(href)) return void 0;
	try {
		const url = new URL(href, window.location.origin);
		return url.origin === window.location.origin ? url : void 0;
	} catch {
		return;
	}
}
function decodeResourceId(value) {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}
function buildResourceUrl(type, id, projectId) {
	const encodedId = encodeURIComponent(id);
	if (projectId) {
		if (type === "data-table") return `/projects/${projectId}/datatables/${encodedId}`;
		if (type === "credential") return `/projects/${projectId}/credentials/${encodedId}`;
		if (type === "agent") return `/projects/${projectId}/agents/${encodedId}`;
	}
	if (type === "workflow") return `/workflow/${encodedId}`;
	if (type === "credential") return `/home/credentials/${encodedId}`;
	if (type === "data-table") return "/home/datatables";
	if (type === "agent") return "/home/agents";
	return "#";
}
// src/features/ai/instanceAi/artifactLinks.ts
var ARTIFACT_LINK_TYPES = [
	"workflow",
	"credential",
	"data-table",
	"agent",
	"skill",
	"app"
];
function isArtifactLinkType(value) {
	return ARTIFACT_LINK_TYPES.some((type) => type === value);
}
/**
* The named route of a resource. Without a project, a data table or an agent
* falls back to its list, and an app has no route.
*/
function artifactRoute(type, id, projectId) {
	switch (type) {
		case "workflow": return {
			name: VIEWS.WORKFLOW,
			params: { workflowId: id }
		};
		case "credential": return projectId ? {
			name: VIEWS.PROJECTS_CREDENTIALS,
			params: {
				projectId,
				credentialId: id
			}
		} : {
			name: VIEWS.CREDENTIALS,
			params: { credentialId: id }
		};
		case "data-table": return projectId ? {
			name: DATA_TABLE_DETAILS,
			params: {
				projectId,
				id
			}
		} : { name: DATA_TABLE_VIEW };
		case "agent": return projectId ? {
			name: AGENT_BUILDER_VIEW,
			params: {
				projectId,
				agentId: id
			}
		} : { name: AGENTS_LIST_VIEW };
		case "skill": return {
			name: VIEWS.SETTINGS_CONTEXT_SKILLS,
			query: { skillId: id }
		};
		case "app": return projectId ? {
			name: APP_DETAIL_VIEW,
			params: {
				projectId,
				appId: id
			}
		} : void 0;
	}
}
function useArtifactLinks() {
	const router = useRouter();
	function artifactHref(type, id, projectId) {
		const route = artifactRoute(type, id, projectId);
		return route ? router.resolve(route).href : void 0;
	}
	function artifactUrl(type, id, projectId) {
		const href = artifactHref(type, id, projectId);
		return href ? new URL(href, window.location.origin).toString() : void 0;
	}
	function openArtifactInNewTab(type, id, projectId) {
		const href = artifactHref(type, id, projectId);
		if (!href) return false;
		window.open(href, "_blank", "noopener");
		return true;
	}
	/** Adds the router base and keeps the path, query and fragment as written. */
	function routerPathHref(fullPath) {
		return router.options.history.createHref(fullPath);
	}
	/**
	* Removes the router base once, so the link matches the app routes. A base
	* that is also an app route segment, such as `/workflow/`, is not supported
	* for links that leave out the base.
	*/
	function toRouterPath(href) {
		const url = getSameOriginUrl(href);
		if (!url) return void 0;
		const base = router.options.history.base;
		const pathname = base !== "" && (url.pathname === base || url.pathname.startsWith(`${base}/`)) ? url.pathname.slice(base.length) || "/" : url.pathname;
		return {
			pathname,
			fullPath: `${pathname}${url.search}${url.hash}`
		};
	}
	return {
		artifactHref,
		artifactUrl,
		openArtifactInNewTab,
		routerPathHref,
		toRouterPath
	};
}
export { decodeResourceId as a, resourceIcons as c, buildResourceUrl as i, useArtifactLinks as n, getResourceLinkIcon as o, INTERNAL_ROUTE_PATTERNS as r, getSameOriginUrl as s, isArtifactLinkType as t };

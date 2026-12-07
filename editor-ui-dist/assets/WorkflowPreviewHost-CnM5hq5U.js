import { Gd as createElementBlock, Jf as shallowRef, Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Yd as createVNode, Zd as defineComponent, cp as init_shared_esm_bundler, ep as unref, gf as provide, hf as openBlock, kf as watch, lf as onBeforeUnmount, nf as init_runtime_core_esm_bundler, sf as nextTick, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { $d as disposeWorkflowExecutionStateStore, KS as WorkflowDocumentStoreKey, LS as EditorEnabledFeaturesKey, cu as useWorkflowNormalization, ff as disposeWorkflowDocumentStore, gf as useWorkflowDocumentStore, gm as disposeNDVStore, mP as _plugin_vue_export_helper_default, pP as N8nIcon_default, pd as canvasEventBus, qS as WorkflowIdKey, tf as useWorkflowExecutionStateStore, vf as assignNodeId, ym as useNDVStore } from "./app-DQmClAju.js";
import { t as NodeView_default } from "./NodeView-DQTyNYBi.js";
import { t as useNodeTypesLoad } from "./useNodeTypesLoad-BAb2jRJE.js";
// src/app/components/WorkflowPreviewHost.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var WorkflowPreviewHost_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "WorkflowPreviewHost",
	props: {
		documentId: {},
		workflow: {},
		showNodeIssues: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		const { normalizeWorkflowData } = useWorkflowNormalization();
		const nodeTypes = useNodeTypesLoad();
		const documentStore = shallowRef(null);
		const workflowId = computed(() => documentStore.value?.workflowId ?? "");
		provide(WorkflowIdKey, workflowId);
		provide(WorkflowDocumentStoreKey, documentStore);
		provide(EditorEnabledFeaturesKey, computed(() => ({
			readOnly: true,
			expandGroups: "all",
			aiAssistant: false,
			aiBuilder: false,
			executionSuccessToasts: false,
			executionErrorToasts: false,
			showNodeIssues: props.showNodeIssues
		})));
		function disposePreviewStores() {
			const scopedDocumentStore = documentStore.value;
			if (!scopedDocumentStore) return;
			const documentId = scopedDocumentStore.documentId;
			documentStore.value = null;
			disposeNDVStore(useNDVStore(documentId));
			disposeWorkflowExecutionStateStore(useWorkflowExecutionStateStore(documentId));
			disposeWorkflowDocumentStore(scopedDocumentStore);
		}
		async function hydratePreview() {
			if (documentStore.value) disposePreviewStores();
			const [workflowIdFromDocumentId, version] = props.documentId.split("@");
			const scopedDocumentStore = useWorkflowDocumentStore(props.documentId);
			const previewNodes = (props.workflow.nodes ?? []).map((node) => {
				const previewNode = { ...node };
				if (!previewNode.id) assignNodeId(previewNode);
				return previewNode;
			});
			const { nodes, connections } = normalizeWorkflowData({
				nodes: previewNodes,
				connections: props.workflow.connections ?? {}
			});
			scopedDocumentStore.hydrate({
				name: "",
				active: false,
				isArchived: false,
				createdAt: "",
				updatedAt: "",
				...props.workflow,
				id: workflowIdFromDocumentId,
				versionId: version,
				nodes,
				connections
			});
			documentStore.value = scopedDocumentStore;
			await nextTick();
			canvasEventBus.emit("fitView");
		}
		watch(() => [
			props.documentId,
			props.workflow,
			nodeTypes.isLoading.value
		], ([, , nodeTypesLoading]) => {
			if (nodeTypesLoading) return;
			hydratePreview();
		}, { immediate: true });
		onBeforeUnmount(() => {
			disposePreviewStores();
		});
		const isReady = computed(() => documentStore.value !== null);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.host),
				"data-test-id": "workflow-preview-host"
			}, [isReady.value ? (openBlock(), createBlock(NodeView_default, { key: 0 })) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.centerState)
			}, [createVNode(unref(N8nIcon_default), {
				icon: "loader-circle",
				size: 80,
				spin: ""
			})], 2))], 2);
		};
	}
}), [["__cssModules", { "$style": {
	host: "_host_1m0j7_1",
	centerState: "_centerState_1m0j7_9"
} }]]);
export { WorkflowPreviewHost_default as t };

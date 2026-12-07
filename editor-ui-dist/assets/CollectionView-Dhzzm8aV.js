import { Df as useTemplateRef, Ep as toDisplayString, Gd as createElementBlock, Gf as ref, Hd as createBaseVNode, Jd as createTextVNode, Ld as Fragment, Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Yd as createVNode, Zd as defineComponent, Zo as useRouter, _f as renderList, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, kf as watch, nf as init_runtime_core_esm_bundler, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { CP as useI18n, KC as useToast, Kj as N8nBreadcrumbs_default, LE as ALLOWED_AGENT_FILE_EXTENSIONS, RN as ContextMenu_default, Wm as useProjectsStore, ew as useSettingsStore, lP as N8nText_default, mP as _plugin_vue_export_helper_default, of as useDocumentTitle, pN as N8nHeading_default, qC as VIEWS } from "./app-DQmClAju.js";
import { a as AgentPanel_default, n as AgentChipButton_default, t as AgentChipRow_default } from "./AgentChipRow-CoDBrMCq.js";
import { t as useAgentProjectBreadcrumb } from "./useAgentProjectBreadcrumb-BifkG5n9.js";
import { t as ProjectIcon_default } from "./ProjectIcon-D3dBLk7V.js";
import { t as useCollectionsStore } from "./collections.store-BNAOKyrs.js";
// src/features/settings/context/views/CollectionView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["accept"];
var COLLECTIONS_CRUMB = "collections";
var CollectionView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionView",
	props: {
		projectId: {},
		collectionId: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const router = useRouter();
		const toast = useToast();
		const collectionsStore = useCollectionsStore();
		const projectsStore = useProjectsStore();
		const settingsStore = useSettingsStore();
		const documentTitle = useDocumentTitle();
		const files = ref([]);
		const agents = ref([]);
		const collection = ref(null);
		const uploading = ref(false);
		const fileInput = useTemplateRef("fileInput");
		const { projectName, projectIcon } = useAgentProjectBreadcrumb(computed(() => props.projectId));
		const projectRoute = computed(() => ({
			name: VIEWS.PROJECTS_WORKFLOWS,
			params: { projectId: props.projectId }
		}));
		const collectionsRoute = { name: VIEWS.SETTINGS_CONTEXT_COLLECTIONS };
		const breadcrumbItems = computed(() => [
			{
				id: props.projectId,
				label: projectName.value ?? i18n.baseText("agents.builder.header.projectFallback"),
				href: router.resolve(projectRoute.value).href
			},
			{
				id: COLLECTIONS_CRUMB,
				label: i18n.baseText("settings.context.collections.title"),
				href: router.resolve(collectionsRoute).href
			},
			...collection.value ? [{
				id: collection.value.id,
				label: collection.value.name
			}] : []
		]);
		const fileMenuItems = computed(() => [{
			type: "item",
			id: "remove",
			label: i18n.baseText("settings.context.collections.files.remove"),
			icon: {
				type: "icon",
				value: "trash-2"
			}
		}]);
		function onBreadcrumbSelect(item) {
			if (item.id === props.projectId) router.push(projectRoute.value);
			else if (item.id === COLLECTIONS_CRUMB) router.push(collectionsRoute);
		}
		function projectNameOf(projectId) {
			if (projectsStore.personalProject?.id === projectId) return i18n.baseText("projects.menu.personal");
			return projectsStore.myProjects.find((project) => project.id === projectId)?.name;
		}
		const isCurrent = (projectId, collectionId) => projectId === props.projectId && collectionId === props.collectionId;
		watch(() => [props.projectId, props.collectionId], async ([projectId, collectionId]) => {
			collection.value = null;
			try {
				const [loadedCollection, fileList, agentList] = await Promise.all([
					collectionsStore.getCollection(projectId, collectionId),
					collectionsStore.listCollectionFiles(projectId, collectionId),
					collectionsStore.listCollectionAgents(projectId, collectionId)
				]);
				if (!isCurrent(projectId, collectionId)) return;
				files.value = fileList.data;
				agents.value = agentList;
				collection.value = loadedCollection;
				documentTitle.set(loadedCollection.name);
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.error.loadOne"));
			}
		}, { immediate: true });
		async function onFilesSelected(event) {
			const input = event.target;
			if (!(input instanceof HTMLInputElement)) return;
			const selectedFiles = Array.from(input.files ?? []);
			input.value = "";
			if (selectedFiles.length === 0) return;
			const maxFiles = settingsStore.moduleSettings.knowledge?.limits.maxFilesPerUpload;
			if (maxFiles !== void 0 && selectedFiles.length > maxFiles) {
				toast.showError(new Error(i18n.baseText("agents.builder.files.uploadTooManyFiles.message", { interpolate: { max: String(maxFiles) } })), i18n.baseText("agents.builder.files.uploadTooManyFiles.title"));
				return;
			}
			const { projectId, collectionId } = props;
			uploading.value = true;
			for (const file of selectedFiles) try {
				const uploaded = await collectionsStore.uploadCollectionFiles(projectId, collectionId, [file]);
				if (isCurrent(projectId, collectionId)) files.value = [...files.value, ...uploaded];
			} catch (error) {
				toast.showError(error, i18n.baseText("settings.context.collections.files.uploadError", { interpolate: { name: file.name } }));
			}
			uploading.value = false;
		}
		async function removeFile(fileId) {
			try {
				const { projectId, collectionId } = props;
				await collectionsStore.deleteCollectionFile(projectId, collectionId, fileId);
				if (isCurrent(projectId, collectionId)) files.value = files.value.filter((file) => file.id !== fileId);
			} catch (error) {
				toast.showError(error, i18n.baseText("agents.builder.files.deleteError"));
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(_ctx.$style.view),
				"data-test-id": "collection-view"
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.topBar) }, [createVNode(unref(N8nBreadcrumbs_default), {
				items: breadcrumbItems.value,
				theme: "medium",
				onItemSelected: onBreadcrumbSelect
			}, {
				prepend: withCtx(() => [createVNode(ProjectIcon_default, {
					icon: unref(projectIcon),
					size: "mini"
				}, null, 8, ["icon"])]),
				_: 1
			}, 8, ["items"])], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.body) }, [collection.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.column)
			}, [
				createBaseVNode("div", { class: normalizeClass(_ctx.$style.heading) }, [createVNode(unref(N8nHeading_default), {
					tag: "h1",
					size: "xlarge"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(collection.value.name), 1)]),
					_: 1
				}), collection.value.description ? (openBlock(), createBlock(unref(N8nText_default), {
					key: 0,
					color: "text-light",
					"data-test-id": "collection-description"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(collection.value.description), 1)]),
					_: 1
				})) : createCommentVNode("", true)], 2),
				createVNode(AgentPanel_default, {
					header: unref(i18n).baseText("settings.context.collections.contents.title"),
					description: unref(i18n).baseText("settings.context.collections.contents.description")
				}, {
					default: withCtx(() => [createVNode(AgentChipRow_default, {
						label: unref(i18n).baseText("settings.context.collections.files.label"),
						"item-count": files.value.length,
						"add-label": unref(i18n).baseText("agents.builder.files.upload"),
						disabled: uploading.value,
						onAdd: _cache[0] || (_cache[0] = ($event) => fileInput.value?.click())
					}, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(files.value, (file) => {
							return openBlock(), createBlock(unref(ContextMenu_default), {
								key: file.id,
								items: fileMenuItems.value,
								onSelect: ($event) => removeFile(file.id)
							}, {
								trigger: withCtx(() => [createVNode(AgentChipButton_default, {
									icon: "file",
									class: normalizeClass(_ctx.$style.filePill),
									"data-test-id": "collection-file-pill"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(file.fileName), 1)]),
									_: 2
								}, 1032, ["class"])]),
								_: 2
							}, 1032, ["items", "onSelect"]);
						}), 128))]),
						_: 1
					}, 8, [
						"label",
						"item-count",
						"add-label",
						"disabled"
					]), createBaseVNode("input", {
						ref_key: "fileInput",
						ref: fileInput,
						type: "file",
						multiple: "",
						hidden: "",
						accept: unref(ALLOWED_AGENT_FILE_EXTENSIONS).join(","),
						"data-test-id": "collection-files-upload-input",
						onChange: onFilesSelected
					}, null, 40, _hoisted_1)]),
					_: 1
				}, 8, ["header", "description"]),
				createVNode(AgentPanel_default, {
					header: unref(i18n).baseText("settings.context.collections.usedBy.title"),
					description: unref(i18n).baseText("settings.context.collections.usedBy.description")
				}, {
					default: withCtx(() => [agents.value.length > 0 ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(_ctx.$style.pills)
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(agents.value, (agent) => {
						return openBlock(), createBlock(AgentChipButton_default, {
							key: agent.id,
							icon: "bot",
							clickable: false,
							"data-test-id": "collection-agent-pill"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(agent.name) + " ", 1), projectNameOf(agent.projectId) ? (openBlock(), createBlock(unref(N8nText_default), {
								key: 0,
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(projectNameOf(agent.projectId)), 1)]),
								_: 2
							}, 1024)) : createCommentVNode("", true)]),
							_: 2
						}, 1024);
					}), 128))], 2)) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						size: "small",
						color: "text-light",
						"data-test-id": "collection-used-by-empty"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.usedBy.empty")), 1)]),
						_: 1
					}))]),
					_: 1
				}, 8, ["header", "description"])
			], 2)) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	view: "_view_ki4lg_1",
	topBar: "_topBar_ki4lg_9",
	body: "_body_ki4lg_22",
	column: "_column_ki4lg_29",
	heading: "_heading_ki4lg_38",
	filePill: "_filePill_ki4lg_44",
	pills: "_pills_ki4lg_48"
} }]]);
export { CollectionView_default as default };

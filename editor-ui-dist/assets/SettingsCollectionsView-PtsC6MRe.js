import { Ep as toDisplayString, Gd as createElementBlock, Gf as ref, Hd as createBaseVNode, Id as withModifiers, Jd as createTextVNode, Kd as createSlots, Ld as Fragment, Lf as init_reactivity_esm_bundler, Od as init_runtime_dom_esm_bundler, Ud as createBlock, Uf as reactive, Vd as computed, Wd as createCommentVNode, Yd as createVNode, Zd as defineComponent, Zo as useRouter, _f as renderList, cp as init_shared_esm_bundler, ep as unref, ff as onMounted, hf as openBlock, jf as withCtx, kf as watch, nf as init_runtime_core_esm_bundler, vf as renderSlot, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { BN as N8nActionToggle_default, CP as useI18n, Fj as DialogBody_default, Gj as N8nDataTableServer_default, HD as getResourcePermissions, KC as useToast, Lj as Dialog_default, MM as SettingsPageHeader_default, NM as SettingsLayout_default, Nu as TimeAgo_default, ON as N8nCallout_default, Pj as DialogFooter_default, Vm as splitName, Wm as useProjectsStore, aN as N8nOption_default, dP as N8nButton_default, eh as useRBACStore, fT as ResponseError, iN as N8nSelect_default, lP as N8nText_default, mP as _plugin_vue_export_helper_default, of as useDocumentTitle, pN as N8nHeading_default, qC as VIEWS, qN as N8nBadge_default, rv as DEFAULT_PROJECT_ICON, sN as N8nInputLabel_default, tN as N8nFormInput_default } from "./app-YsJu0UWS.js";
import { t as useLatestFetch } from "./useLatestFetch-BbY0XpOO.js";
import { t as ProjectIcon_default } from "./ProjectIcon-Dh3gU6M2.js";
import { t as useCollectionsStore } from "./collections.store-RJ8j7wZG.js";
// src/features/settings/context/components/CollectionModal.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$1 = { key: 0 };
var CollectionModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionModal",
	props: {
		open: { type: Boolean },
		collection: {}
	},
	emits: [
		"update:open",
		"saved",
		"created"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const projectsStore = useProjectsStore();
		const collectionsStore = useCollectionsStore();
		const PERSONAL_ICON = {
			type: "icon",
			value: "user"
		};
		const form = reactive({
			name: "",
			description: "",
			projectId: ""
		});
		const nameValid = ref(false);
		const descriptionValid = ref(false);
		/** The required errors show once the user tries to submit, not while they fill the form. */
		const submitted = ref(false);
		/** A name the server refused, such as a taken name. Typing a new name clears it. */
		const serverNameError = ref("");
		const saving = ref(false);
		/** A save reports back only while its opening is current, so it never closes a newer dialog. */
		let openToken = 0;
		const nameRules = [{
			name: "MAX_LENGTH",
			config: { maximum: 128 }
		}];
		const descriptionRules = [{
			name: "MAX_LENGTH",
			config: { maximum: 512 }
		}];
		function canCreateIn(scopes) {
			return getResourcePermissions(scopes).agent?.update === true;
		}
		const projectOptions = computed(() => {
			const options = [];
			const personal = projectsStore.personalProject;
			if (personal && canCreateIn(personal.scopes)) options.push({
				id: personal.id,
				label: i18n.baseText("settings.context.collections.modal.project.personal"),
				icon: PERSONAL_ICON
			});
			for (const project of projectsStore.myProjects) {
				if (project.type !== "team" || !canCreateIn(project.scopes)) continue;
				options.push({
					id: project.id,
					label: project.name ?? project.id,
					icon: project.icon ?? DEFAULT_PROJECT_ICON
				});
			}
			return options;
		});
		const selectedProjectIcon = computed(() => projectOptions.value.find((option) => option.id === form.projectId)?.icon ?? DEFAULT_PROJECT_ICON);
		watch(projectOptions, (options) => {
			if (!options.some((option) => option.id === form.projectId)) form.projectId = options[0]?.id ?? "";
		}, { immediate: true });
		const isEdit = computed(() => Boolean(props.collection));
		const isValid = computed(() => nameValid.value && descriptionValid.value && (isEdit.value || form.projectId !== ""));
		const trimmedName = computed(() => form.name.trim());
		const trimmedDescription = computed(() => form.description.trim());
		/** The fields that differ from the saved collection, so a save sends only those. */
		function changesTo(current) {
			const changes = {};
			if (trimmedName.value !== current.name) changes.name = trimmedName.value;
			if (trimmedDescription.value !== current.description) changes.description = trimmedDescription.value;
			return changes;
		}
		const hasChanges = computed(() => {
			const current = props.collection;
			if (!current) return false;
			return Object.keys(changesTo(current)).length > 0;
		});
		const canSubmit = computed(() => !isEdit.value || hasChanges.value);
		function isNameTakenError(error) {
			return error instanceof ResponseError && error.httpStatusCode === 409;
		}
		watch(() => [form.name, form.projectId], () => {
			serverNameError.value = "";
		});
		function resetForm() {
			form.name = props.collection?.name ?? "";
			form.description = props.collection?.description ?? "";
			form.projectId = projectOptions.value[0]?.id ?? "";
			submitted.value = false;
			serverNameError.value = "";
		}
		function closeModal() {
			emit("update:open", false);
		}
		async function saveCollection(editing) {
			if (editing) return await collectionsStore.updateCollection(editing.homeProject.id, editing.id, changesTo(editing));
			return await collectionsStore.createCollection(form.projectId, {
				name: trimmedName.value,
				description: trimmedDescription.value
			});
		}
		async function handleSubmit() {
			if (!canSubmit.value) return;
			submitted.value = true;
			if (!isValid.value || saving.value) return;
			const token = openToken;
			const editing = props.collection ?? null;
			saving.value = true;
			try {
				const collection = await saveCollection(editing);
				emit("saved", collection);
				if (token === openToken) {
					if (editing) closeModal();
					else emit("created", collection);
				}
				const successKey = editing ? "settings.context.collections.edit.success" : "settings.context.collections.create.success";
				showMessage({
					title: i18n.baseText(successKey, { interpolate: { name: collection.name } }),
					type: "success"
				});
			} catch (error) {
				if (token === openToken && isNameTakenError(error)) {
					serverNameError.value = i18n.baseText("settings.context.collections.modal.name.taken");
					return;
				}
				const errorKey = editing ? "settings.context.collections.error.update" : "settings.context.collections.error.create";
				showError(error, i18n.baseText(errorKey));
			} finally {
				saving.value = false;
			}
		}
		watch(() => props.open, (open) => {
			if (!open) return;
			openToken += 1;
			resetForm();
			if (!isEdit.value) projectsStore.getMyProjects();
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: __props.open,
				header: unref(i18n).baseText(isEdit.value ? "settings.context.collections.modal.edit.title" : "settings.context.collections.modal.title"),
				"disable-outside-pointer-events": true,
				"data-test-id": "collection-modal",
				"onUpdate:open": _cache[5] || (_cache[5] = ($event) => emit("update:open", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.form) }, {
					default: withCtx(() => [
						createBaseVNode("div", null, [createVNode(unref(N8nFormInput_default), {
							modelValue: form.name,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.name = $event),
							name: "collection-name",
							"focus-initially": "",
							required: "",
							label: unref(i18n).baseText("settings.context.collections.modal.name.label"),
							placeholder: unref(i18n).baseText("settings.context.collections.modal.name.placeholder"),
							maxlength: unref(128),
							"validate-on-blur": false,
							"show-validation-warnings": submitted.value,
							"validation-rules": nameRules,
							"data-test-id": "collection-name-input",
							onValidate: _cache[1] || (_cache[1] = (value) => nameValid.value = value),
							onEnter: handleSubmit
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder",
							"maxlength",
							"show-validation-warnings"
						]), serverNameError.value ? (openBlock(), createBlock(unref(N8nText_default), {
							key: 0,
							class: normalizeClass(_ctx.$style.hint),
							tag: "p",
							size: "small",
							color: "danger",
							"data-test-id": "collection-name-error"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(serverNameError.value), 1)]),
							_: 1
						}, 8, ["class"])) : createCommentVNode("", true)]),
						createBaseVNode("div", null, [createVNode(unref(N8nFormInput_default), {
							modelValue: form.description,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.description = $event),
							name: "collection-description",
							type: "textarea",
							required: "",
							label: unref(i18n).baseText("settings.context.collections.modal.description.label"),
							placeholder: unref(i18n).baseText("settings.context.collections.modal.description.placeholder"),
							autosize: {
								minRows: 2,
								maxRows: 6
							},
							maxlength: unref(512),
							"validate-on-blur": false,
							"show-validation-warnings": submitted.value,
							"validation-rules": descriptionRules,
							"data-test-id": "collection-description-input",
							onValidate: _cache[3] || (_cache[3] = (value) => descriptionValid.value = value)
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder",
							"maxlength",
							"show-validation-warnings"
						]), createBaseVNode("div", { class: normalizeClass([_ctx.$style.hint, _ctx.$style.descriptionHint]) }, [createVNode(unref(N8nText_default), {
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.modal.description.hint")), 1)]),
							_: 1
						}), createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.counter),
							size: "small",
							color: "text-light",
							"data-test-id": "collection-description-counter"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(form.description.length) + " / " + toDisplayString(unref(512)), 1)]),
							_: 1
						}, 8, ["class"])], 2)]),
						!isEdit.value ? (openBlock(), createElementBlock("div", _hoisted_1$1, [createVNode(unref(N8nInputLabel_default), {
							label: unref(i18n).baseText("settings.context.collections.modal.project.label"),
							color: "text-dark"
						}, {
							default: withCtx(() => [createVNode(unref(N8nSelect_default), {
								modelValue: form.projectId,
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.projectId = $event),
								size: "large",
								teleported: false,
								"data-test-id": "collection-project-select"
							}, {
								prefix: withCtx(() => [createVNode(ProjectIcon_default, {
									icon: selectedProjectIcon.value,
									size: "mini",
									"border-less": ""
								}, null, 8, ["icon"])]),
								default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(projectOptions.value, (option) => {
									return openBlock(), createBlock(unref(N8nOption_default), {
										key: option.id,
										value: option.id,
										label: option.label
									}, {
										default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.option) }, [createVNode(ProjectIcon_default, {
											icon: option.icon,
											size: "mini",
											"border-less": ""
										}, null, 8, ["icon"]), createBaseVNode("span", null, toDisplayString(option.label), 1)], 2)]),
										_: 2
									}, 1032, ["value", "label"]);
								}), 128))]),
								_: 1
							}, 8, ["modelValue"])]),
							_: 1
						}, 8, ["label"]), createVNode(unref(N8nText_default), {
							class: normalizeClass(_ctx.$style.hint),
							tag: "p",
							size: "small",
							color: "text-light"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.modal.project.hint")), 1)]),
							_: 1
						}, 8, ["class"])])) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						label: unref(i18n).baseText("settings.context.collections.modal.cancel"),
						"data-test-id": "collection-modal-cancel",
						onClick: closeModal
					}, null, 8, ["label"]), createVNode(unref(N8nButton_default), {
						loading: saving.value,
						disabled: !canSubmit.value,
						label: unref(i18n).baseText(isEdit.value ? "settings.context.collections.modal.edit.submit" : "settings.context.collections.modal.submit"),
						"data-test-id": "collection-modal-submit",
						onClick: handleSubmit
					}, null, 8, [
						"loading",
						"disabled",
						"label"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open", "header"]);
		};
	}
}), [["__cssModules", { "$style": {
	form: "_form_1pnis_1",
	hint: "_hint_1pnis_7",
	descriptionHint: "_descriptionHint_1pnis_11",
	counter: "_counter_1pnis_17",
	option: "_option_1pnis_22"
} }]]);
// src/features/settings/context/components/CollectionsTable.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1 = { "data-test-id": "collections-table" };
var _hoisted_2 = ["onClick"];
var CollectionsTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CollectionsTable",
	props: {
		collections: {},
		loading: { type: Boolean },
		showEmpty: { type: Boolean }
	},
	emits: [
		"open",
		"edit",
		"delete"
	],
	setup(__props, { emit: __emit }) {
		const PERSONAL_ICON = {
			type: "icon",
			value: "user"
		};
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const projectsStore = useProjectsStore();
		const rbacStore = useRBACStore();
		function projectScopes(projectId) {
			const personal = projectsStore.personalProject;
			if (personal?.id === projectId) return personal.scopes;
			return projectsStore.myProjects.find((project) => project.id === projectId)?.scopes;
		}
		function canChange(collection) {
			if (rbacStore.hasScope("agent:update")) return true;
			const scopes = projectScopes(collection.homeProject.id);
			return getResourcePermissions(scopes).agent?.update === true;
		}
		const rowActions = computed(() => [{
			value: "edit",
			label: i18n.baseText("settings.context.collections.actions.edit")
		}, {
			value: "delete",
			label: i18n.baseText("settings.context.collections.actions.delete"),
			destructive: true
		}]);
		function onAction(collection, action) {
			if (action === "edit") emit("edit", collection);
			else emit("delete", collection);
		}
		function onRowClick(_event, payload) {
			emit("open", payload.item);
		}
		function projectLabel(project) {
			if (project.id === projectsStore.personalProject?.id) return i18n.baseText("settings.context.collections.project.personal");
			if (project.type === "personal") {
				const { name, email } = splitName(project.name);
				return name ?? email ?? project.name;
			}
			return project.name;
		}
		function projectIcon(project) {
			if (project.type === "personal") return PERSONAL_ICON;
			return projectsStore.myProjects.find((candidate) => candidate.id === project.id)?.icon ?? DEFAULT_PROJECT_ICON;
		}
		function fileCount(collection) {
			return i18n.baseText("settings.context.collections.fileCount", {
				interpolate: { count: collection.fileCount },
				adjustToNumber: collection.fileCount
			});
		}
		const headers = computed(() => [
			{
				title: i18n.baseText("settings.context.collections.columns.collection"),
				key: "name",
				width: 420,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.project"),
				key: "homeProject",
				width: 220,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.contents"),
				key: "fileCount",
				width: 130,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.agents"),
				key: "agentCount",
				width: 100,
				disableSort: true,
				resize: false
			},
			{
				title: i18n.baseText("settings.context.collections.columns.updatedAt"),
				key: "updatedAt",
				width: 130,
				disableSort: true,
				resize: false
			},
			{
				title: "",
				key: "actions",
				align: "end",
				width: 64,
				disableSort: true,
				resize: false,
				value: () => void 0
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(N8nDataTableServer_default), {
				headers: headers.value,
				items: props.collections,
				"items-length": props.collections.length,
				loading: props.loading,
				pagination: false,
				"row-props": { class: _ctx.$style.row },
				"onClick:row": onRowClick
			}, createSlots({
				[`item.name`]: withCtx(({ item }) => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.collection) }, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(_ctx.$style.open),
					onClick: withModifiers(($event) => emit("open", item), ["stop"])
				}, [createVNode(unref(N8nText_default), {
					size: "medium",
					color: "text-dark",
					"data-test-id": "collection-name"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
					_: 2
				}, 1024)], 10, _hoisted_2), createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					class: normalizeClass(_ctx.$style.description),
					"data-test-id": "collection-description"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.description), 1)]),
					_: 2
				}, 1032, ["class"])], 2)]),
				[`item.homeProject`]: withCtx(({ item }) => [createVNode(unref(N8nBadge_default), {
					variant: "outline",
					class: normalizeClass(_ctx.$style.badge),
					"data-test-id": "collection-project"
				}, {
					leading: withCtx(() => [createVNode(ProjectIcon_default, {
						class: normalizeClass(_ctx.$style.icon),
						icon: projectIcon(item.homeProject),
						size: "mini",
						"border-less": ""
					}, null, 8, ["class", "icon"])]),
					default: withCtx(() => [createTextVNode(" " + toDisplayString(projectLabel(item.homeProject)), 1)]),
					_: 2
				}, 1032, ["class"])]),
				[`item.fileCount`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: item.fileCount === 0 ? "text-light" : "text-base",
					"data-test-id": "collection-contents"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(fileCount(item)), 1)]),
					_: 2
				}, 1032, ["color"])]),
				[`item.agentCount`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: item.agentCount === 0 ? "text-light" : "text-base",
					class: normalizeClass(_ctx.$style.number),
					"data-test-id": "collection-agents"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(item.agentCount === 0 ? "—" : item.agentCount), 1)]),
					_: 2
				}, 1032, ["color", "class"])]),
				[`item.updatedAt`]: withCtx(({ item }) => [createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-light",
					"data-test-id": "collection-updated-at"
				}, {
					default: withCtx(() => [createVNode(TimeAgo_default, { date: item.updatedAt }, null, 8, ["date"])]),
					_: 2
				}, 1024)]),
				[`item.actions`]: withCtx(({ item }) => [canChange(item) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(_ctx.$style.actions),
					onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
				}, [createVNode(unref(N8nActionToggle_default), {
					actions: rowActions.value,
					"aria-label": unref(i18n).baseText("node.moreActions"),
					"data-test-id": "collection-row-actions",
					onAction: (action) => onAction(item, action)
				}, null, 8, [
					"actions",
					"aria-label",
					"onAction"
				])], 2)) : createCommentVNode("", true)]),
				_: 2
			}, [props.showEmpty ? {
				name: "cover",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "empty")]),
				key: "0"
			} : void 0]), 1032, [
				"headers",
				"items",
				"items-length",
				"loading",
				"row-props"
			])]);
		};
	}
}), [["__cssModules", { "$style": {
	collection: "_collection_pxrz8_1",
	open: "_open_pxrz8_9",
	description: "_description_pxrz8_19",
	badge: "_badge_pxrz8_29",
	icon: "_icon_pxrz8_37",
	number: "_number_pxrz8_41",
	actions: "_actions_pxrz8_45",
	row: "_row_pxrz8_50"
} }]]);
// src/features/settings/context/components/DeleteCollectionDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var DeleteCollectionDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "DeleteCollectionDialog",
	props: { collection: {} },
	emits: ["close", "deleted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const i18n = useI18n();
		const { showError, showMessage } = useToast();
		const collectionsStore = useCollectionsStore();
		const deleting = ref(false);
		const agentCount = computed(() => props.collection.agentCount);
		function close() {
			if (deleting.value) return;
			emit("close");
		}
		function onOpenChange(open) {
			if (!open) close();
		}
		async function deleteCollection() {
			if (deleting.value) return;
			const collection = props.collection;
			deleting.value = true;
			try {
				await collectionsStore.deleteCollection(collection.homeProject.id, collection.id);
				showMessage({
					title: i18n.baseText("settings.context.collections.delete.success", { interpolate: { name: collection.name } }),
					type: "success"
				});
				emit("deleted", collection);
			} catch (error) {
				showError(error, i18n.baseText("settings.context.collections.error.delete"));
			} finally {
				deleting.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: "",
				header: unref(i18n).baseText("settings.context.collections.delete.title", { interpolate: { name: __props.collection.name } }),
				"data-test-id": "collection-delete-dialog",
				"onUpdate:open": onOpenChange
			}, {
				default: withCtx(() => [createVNode(unref(DialogBody_default), { class: normalizeClass(_ctx.$style.body) }, {
					default: withCtx(() => [createVNode(unref(N8nText_default), { tag: "p" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.message")), 1)]),
						_: 1
					}), agentCount.value > 0 ? (openBlock(), createBlock(unref(N8nCallout_default), {
						key: 0,
						theme: "warning",
						"data-test-id": "collection-delete-agents-warning"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.agents", {
							interpolate: { count: agentCount.value },
							adjustToNumber: agentCount.value
						})), 1)]),
						_: 1
					})) : (openBlock(), createBlock(unref(N8nText_default), {
						key: 1,
						tag: "p",
						"data-test-id": "collection-delete-no-agents"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.delete.noAgents")), 1)]),
						_: 1
					}))]),
					_: 1
				}, 8, ["class"]), createVNode(unref(DialogFooter_default), null, {
					default: withCtx(() => [createVNode(unref(N8nButton_default), {
						variant: "outline",
						disabled: deleting.value,
						label: unref(i18n).baseText("settings.context.collections.delete.cancel"),
						"data-test-id": "collection-delete-cancel",
						onClick: close
					}, null, 8, ["disabled", "label"]), createVNode(unref(N8nButton_default), {
						variant: "destructive",
						loading: deleting.value,
						label: unref(i18n).baseText("settings.context.collections.delete.confirm"),
						"data-test-id": "collection-delete-confirm",
						onClick: deleteCollection
					}, null, 8, ["loading", "label"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["header"]);
		};
	}
}), [["__cssModules", { "$style": { body: "_body_143uo_1" } }]]);
// src/features/settings/context/views/SettingsCollectionsView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsCollectionsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsCollectionsView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const collectionsStore = useCollectionsStore();
		const { showError } = useToast();
		const modalOpen = ref(false);
		/** The collection the dialog edits. None means the dialog creates one. */
		const editingCollection = ref(null);
		const deletingCollection = ref(null);
		const loadFailed = ref(false);
		const { next: nextLoad } = useLatestFetch();
		const showEmptyState = computed(() => !collectionsStore.loading && !loadFailed.value && collectionsStore.count === 0);
		async function load() {
			const isLatest = nextLoad();
			try {
				await collectionsStore.fetchCollections();
				if (isLatest()) loadFailed.value = false;
			} catch (error) {
				if (!isLatest()) return;
				loadFailed.value = true;
				showError(error, i18n.baseText("settings.context.collections.error.load"));
			}
		}
		function openCreateModal() {
			editingCollection.value = null;
			modalOpen.value = true;
		}
		function openEditModal(collection) {
			editingCollection.value = collection;
			modalOpen.value = true;
		}
		async function openCollection(collection) {
			await router.push({
				name: VIEWS.KNOWLEDGE_COLLECTION,
				params: {
					projectId: collection.homeProject.id,
					collectionId: collection.id
				}
			});
		}
		async function onCreated(collection) {
			modalOpen.value = false;
			await openCollection(collection);
		}
		function openDeleteDialog(collection) {
			deletingCollection.value = collection;
		}
		function closeDeleteDialog() {
			deletingCollection.value = null;
		}
		async function onDeleted() {
			closeDeleteDialog();
			await load();
		}
		async function goBack() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT });
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.collections.title"));
			await load();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"full-width": "",
				"show-back": "",
				"back-label": unref(i18n).baseText("settings.context.collections.back"),
				"data-test-id": "settings-collections",
				onBack: goBack
			}, {
				default: withCtx(() => [
					createVNode(unref(SettingsPageHeader_default), {
						title: unref(i18n).baseText("settings.context.collections.title"),
						description: unref(i18n).baseText("settings.context.collections.description"),
						"show-docs-link": false
					}, null, 8, ["title", "description"]),
					createBaseVNode("div", { class: normalizeClass(_ctx.$style.toolbar) }, [createVNode(unref(N8nButton_default), {
						label: unref(i18n).baseText("settings.context.collections.actions.create"),
						"data-test-id": "collections-create-button",
						onClick: openCreateModal
					}, null, 8, ["label"])], 2),
					createVNode(CollectionsTable_default, {
						collections: unref(collectionsStore).collections,
						loading: unref(collectionsStore).loading,
						"show-empty": showEmptyState.value,
						onOpen: openCollection,
						onEdit: openEditModal,
						onDelete: openDeleteDialog
					}, {
						empty: withCtx(() => [createBaseVNode("div", {
							class: normalizeClass(_ctx.$style.empty),
							"data-test-id": "collections-empty-state"
						}, [
							createVNode(unref(N8nHeading_default), {
								tag: "h2",
								size: "medium",
								bold: ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.title")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nText_default), { color: "text-light" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.collections.empty.description")), 1)]),
								_: 1
							}),
							createVNode(unref(N8nButton_default), {
								label: unref(i18n).baseText("settings.context.collections.actions.create"),
								"data-test-id": "collections-empty-create-button",
								onClick: openCreateModal
							}, null, 8, ["label"])
						], 2)]),
						_: 1
					}, 8, [
						"collections",
						"loading",
						"show-empty"
					]),
					createVNode(CollectionModal_default, {
						open: modalOpen.value,
						"onUpdate:open": _cache[0] || (_cache[0] = ($event) => modalOpen.value = $event),
						collection: editingCollection.value,
						onSaved: load,
						onCreated
					}, null, 8, ["open", "collection"]),
					deletingCollection.value ? (openBlock(), createBlock(DeleteCollectionDialog_default, {
						key: 0,
						collection: deletingCollection.value,
						onClose: closeDeleteDialog,
						onDeleted
					}, null, 8, ["collection"])) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["class", "back-label"]);
		};
	}
}), [["__cssModules", { "$style": {
	layout: "_layout_waqot_3",
	toolbar: "_toolbar_waqot_15",
	empty: "_empty_waqot_21"
} }]]);
export { SettingsCollectionsView_default as default };

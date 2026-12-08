import { $f as init_shared_esm_bundler, Bd as createVNode, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Ho as useRouter, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, rf as onMounted, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { DT as VIEWS, FP as SettingsRowGroup_default, HP as SettingsLayout_default, IP as SettingsRowConfigure_default, Jc as isContextPreferencesEnabled, PI as useI18n, TI as _plugin_vue_export_helper_default, TT as useToast, Uc as canManageContextPreferences, VP as SettingsPageHeader_default, XP as PreviewBadge_default, Yc as isContextSkillsEnabled, bI as N8nText_default, jp as useDocumentTitle, nt as useIsCollectionsEnabled, zP as SettingsRow_default } from "./app-BHo1BH9q.js";
import { t as useCollectionsStore } from "./collections.store-BccRWRJJ.js";
import { t as useContextStore } from "./context.store-BYzfF_dT.js";
import { t as useSkillsStore } from "./skills.store-Byc8R4mw.js";
// src/features/settings/context/views/SettingsContextView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var SettingsContextView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsContextView",
	setup(__props) {
		const i18n = useI18n();
		const router = useRouter();
		const documentTitle = useDocumentTitle();
		const contextStore = useContextStore();
		const skillsStore = useSkillsStore();
		const collectionsStore = useCollectionsStore();
		const skillsEnabled = isContextSkillsEnabled();
		const preferencesEnabled = isContextPreferencesEnabled();
		const canManagePreferences = canManageContextPreferences();
		const collectionsEnabled = useIsCollectionsEnabled();
		const { showError } = useToast();
		const preferenceCount = computed(() => i18n.baseText("settings.context.preferences.count", {
			interpolate: { count: contextStore.count },
			adjustToNumber: contextStore.count
		}));
		const skillCount = computed(() => i18n.baseText("settings.context.skills.count", {
			interpolate: { count: skillsStore.count },
			adjustToNumber: skillsStore.count
		}));
		const collectionCount = computed(() => i18n.baseText("settings.context.collections.count", {
			interpolate: { count: collectionsStore.count },
			adjustToNumber: collectionsStore.count
		}));
		async function openSkills() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT_SKILLS });
		}
		async function openPreferences() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT_PREFERENCES });
		}
		async function openCollections() {
			await router.push({ name: VIEWS.SETTINGS_CONTEXT_COLLECTIONS });
		}
		/** Each row reports its own failure: it would otherwise show a zero as though it were real. */
		async function loadCount(fetchCount, errorKey) {
			try {
				await fetchCount();
			} catch (error) {
				showError(error, i18n.baseText(errorKey));
			}
		}
		onMounted(async () => {
			documentTitle.set(i18n.baseText("settings.context.title"));
			await Promise.all([
				preferencesEnabled && loadCount(async () => await contextStore.fetchPreferenceCount(), "settings.context.preferences.error.load"),
				skillsEnabled && loadCount(async () => await skillsStore.fetchSkillCount(), "settings.context.skills.error.load"),
				collectionsEnabled.value && loadCount(async () => await collectionsStore.fetchCollections(), "settings.context.collections.error.load")
			]);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SettingsLayout_default), {
				class: normalizeClass(_ctx.$style.layout),
				"data-test-id": "settings-context-view"
			}, {
				default: withCtx(() => [createVNode(unref(SettingsPageHeader_default), {
					title: unref(i18n).baseText("settings.context.title"),
					description: unref(i18n).baseText("settings.context.description"),
					"show-docs-link": false
				}, {
					titleTrailing: withCtx(() => [createVNode(unref(PreviewBadge_default), { size: "xsmall" })]),
					_: 1
				}, 8, ["title", "description"]), createVNode(unref(SettingsRowGroup_default), null, {
					default: withCtx(() => [
						unref(preferencesEnabled) || unref(canManagePreferences) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 0,
							clickable: "",
							title: unref(i18n).baseText("settings.context.preferences.title"),
							description: unref(i18n).baseText("settings.context.preferences.subtitle"),
							"data-test-id": "settings-context-preferences-row",
							onClick: openPreferences
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: unref(preferencesEnabled) ? preferenceCount.value : unref(i18n).baseText("settings.context.preferences.disabled.status") }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true),
						unref(skillsEnabled) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 1,
							clickable: "",
							title: unref(i18n).baseText("settings.context.skills.title"),
							description: unref(i18n).baseText("settings.context.skills.subtitle"),
							"data-test-id": "settings-context-skills-row",
							onClick: openSkills
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: skillCount.value }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 2,
							title: unref(i18n).baseText("settings.context.skills.title"),
							description: unref(i18n).baseText("settings.context.skills.disabled.description"),
							"data-test-id": "settings-context-skills-row"
						}, {
							action: withCtx(() => [createVNode(unref(N8nText_default), {
								size: "small",
								color: "text-light"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings.context.skills.disabled.status")), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, ["title", "description"])),
						unref(collectionsEnabled) ? (openBlock(), createBlock(unref(SettingsRow_default), {
							key: 3,
							clickable: "",
							title: unref(i18n).baseText("settings.context.collections.title"),
							description: unref(i18n).baseText("settings.context.collections.subtitle"),
							"data-test-id": "settings-context-collections-row",
							onClick: openCollections
						}, {
							action: withCtx(() => [createVNode(unref(SettingsRowConfigure_default), { value: collectionCount.value }, null, 8, ["value"])]),
							_: 1
						}, 8, ["title", "description"])) : createCommentVNode("", true)
					]),
					_: 1
				})]),
				_: 1
			}, 8, ["class"]);
		};
	}
}), [["__cssModules", { "$style": { layout: "_layout_121n7_2" } }]]);
export { SettingsContextView_default as default };

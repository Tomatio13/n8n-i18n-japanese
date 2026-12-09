import { $f as init_shared_esm_bundler, Bd as createVNode, Fd as createCommentVNode, Gf as unref, Hd as defineComponent, Ho as useRouter, Id as createElementBlock, If as ref, Nd as createBaseVNode, Od as Fragment, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, _p as toDisplayString, cf as renderList, fp as normalizeClass, of as openBlock, qd as init_runtime_core_esm_bundler, rf as onMounted, uf as resolveComponent, zd as createTextVNode } from "./vendor-BW7FdCp6.js";
import { Ci as useAiGateway, DN as BaseLayout_default, DT as VIEWS, IT as useRootStore, JP as N8nMenuItem_default, PI as useI18n, SI as N8nButton_default, TI as _plugin_vue_export_helper_default, Yv as useUIStore, bI as N8nText_default, jv as isRouteLocationRaw, sP as N8nScrollArea_default, wI as N8nIcon_default } from "./app-SEEofTu-.js";
import { t as useSettingsItems } from "./useSettingsItems-lmK6k5TS.js";
// src/app/components/SettingsSidebar.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1 = ["data-test-id"];
var SettingsSidebar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsSidebar",
	emits: ["return"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const i18n = useI18n();
		const rootStore = useRootStore();
		const uiStore = useUIStore();
		const { settingsSections, handleSettingsItemSelect } = useSettingsItems();
		const { fetchWallet, isEnabled } = useAiGateway();
		onMounted(() => {
			if (isEnabled.value) fetchWallet();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.container) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.returnBar) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.returnButton),
				"data-test-id": "settings-back",
				onClick: _cache[0] || (_cache[0] = ($event) => emit("return"))
			}, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.arrowIcon) }, [createVNode(unref(N8nIcon_default), {
				icon: "arrow-left",
				size: "small"
			})], 2), createVNode(unref(N8nText_default), { bold: "" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(i18n).baseText("settings")), 1)]),
				_: 1
			})], 2)], 2), createVNode(unref(N8nScrollArea_default), {
				"edge-fade": "y",
				class: normalizeClass(_ctx.$style.scrollArea),
				"data-test-id": "settings-sidebar-scroll"
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.items) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(settingsSections), (section) => {
					return openBlock(), createElementBlock("div", {
						key: section.id,
						class: normalizeClass(_ctx.$style.section),
						"data-test-id": `settings-section-${section.id}`
					}, [section.title ? (openBlock(), createBlock(unref(N8nText_default), {
						key: 0,
						tag: "div",
						size: "small",
						bold: "",
						color: "text-light",
						class: normalizeClass(_ctx.$style.sectionTitle)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(section.title), 1)]),
						_: 2
					}, 1032, ["class"])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(section.items, (item) => {
						return openBlock(), createBlock(unref(N8nMenuItem_default), {
							key: item.id,
							item,
							onClick: ($event) => unref(handleSettingsItemSelect)(item.id)
						}, null, 8, ["item", "onClick"]);
					}), 128))], 10, _hoisted_1);
				}), 128))], 2), createBaseVNode("div", { class: normalizeClass(_ctx.$style.versionContainer) }, [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "small",
					label: `${unref(i18n).baseText("settings.version")} ${unref(rootStore).versionCli}`,
					"data-test-id": "settings-sidebar-version",
					onClick: _cache[1] || (_cache[1] = ($event) => unref(uiStore).openModal(unref("about")))
				}, null, 8, ["label"])], 2)]),
				_: 1
			}, 8, ["class"])], 2);
		};
	}
}), [["__cssModules", { "$style": {
	container: "_container_6bhjl_1",
	scrollArea: "_scrollArea_6bhjl_13",
	returnBar: "_returnBar_6bhjl_17",
	returnButton: "_returnButton_6bhjl_23",
	arrowIcon: "_arrowIcon_6bhjl_33",
	items: "_items_6bhjl_44",
	section: "_section_6bhjl_50",
	sectionTitle: "_sectionTitle_6bhjl_58",
	versionContainer: "_versionContainer_6bhjl_63"
} }]]);
// src/app/layouts/SettingsLayout.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var SettingsLayout_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SettingsLayout",
	setup(__props) {
		const router = useRouter();
		const previousRoute = ref();
		function onReturn() {
			const resolvedSettingsRoute = router.resolve({ name: VIEWS.SETTINGS });
			const resolvedPreviousRoute = isRouteLocationRaw(previousRoute.value) ? router.resolve(previousRoute.value) : null;
			const backRoute = !resolvedPreviousRoute || resolvedPreviousRoute.path.startsWith(resolvedSettingsRoute.path) ? { name: VIEWS.HOMEPAGE } : resolvedPreviousRoute;
			router.push(backRoute);
		}
		onMounted(() => {
			previousRoute.value = router.options.history.state.back;
		});
		return (_ctx, _cache) => {
			const _component_RouterView = resolveComponent("RouterView");
			return openBlock(), createBlock(BaseLayout_default, null, {
				sidebar: withCtx(() => [createVNode(SettingsSidebar_default, { onReturn })]),
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(_ctx.$style.contentContainer) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createVNode(_component_RouterView)], 2)], 2)]),
				_: 1
			});
		};
	}
}), [["__cssModules", { "$style": {
	contentContainer: "_contentContainer_87jwj_1",
	content: "_content_87jwj_1"
} }]]);
export { SettingsLayout_default as default };

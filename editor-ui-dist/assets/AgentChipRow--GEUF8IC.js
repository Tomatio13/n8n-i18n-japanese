import { Ep as toDisplayString, Gd as createElementBlock, Hd as createBaseVNode, Id as withModifiers, Jd as createTextVNode, Kd as createSlots, Ld as Fragment, Lf as init_reactivity_esm_bundler, Od as init_runtime_dom_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Yd as createVNode, Zd as defineComponent, _f as renderList, cp as init_shared_esm_bundler, ep as unref, hf as openBlock, jf as withCtx, nf as init_runtime_core_esm_bundler, vf as renderSlot, wf as useId, xp as normalizeClass } from "./vendor-A743J4Eq.js";
import { CP as useI18n, Cp as describeAgentToolRestriction, Vj as VisuallyHidden_default, dP as N8nButton_default, iP as N8nTooltip_default, lP as N8nText_default, mP as _plugin_vue_export_helper_default, pP as N8nIcon_default } from "./app-YsJu0UWS.js";
// src/features/agents/components/AgentPanelHeader.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1$3 = ["id"];
var AgentPanelHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentPanelHeader",
	props: {
		title: {},
		description: {},
		headerId: {},
		headerVisibility: { default: "visible" }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(__props.headerVisibility === "visually-hidden" && !_ctx.$slots.actions ? _ctx.$style.headingOnly : _ctx.$style.row) }, [__props.headerVisibility === "visually-hidden" ? (openBlock(), createBlock(unref(VisuallyHidden_default), {
				key: 0,
				"as-child": ""
			}, {
				default: withCtx(() => [createBaseVNode("h3", { id: __props.headerId }, toDisplayString(__props.title), 9, _hoisted_1$3)]),
				_: 1
			})) : (openBlock(), createElementBlock("div", {
				key: 1,
				class: normalizeClass(_ctx.$style.copy)
			}, [createVNode(unref(N8nText_default), {
				id: __props.headerId,
				tag: "h3",
				step: "sm",
				bold: true
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
				_: 1
			}, 8, ["id"]), __props.description ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				color: "text-light"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
				_: 1
			})) : createCommentVNode("", true)], 2)), _ctx.$slots.actions ? (openBlock(), createElementBlock("div", {
				key: 2,
				class: normalizeClass(_ctx.$style.actions)
			}, [renderSlot(_ctx.$slots, "actions")], 2)) : createCommentVNode("", true)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	headingOnly: "_headingOnly_1god0_450",
	row: "_row_1god0_454",
	copy: "_copy_1god0_460",
	actions: "_actions_1god0_482",
	shimmer: "_shimmer_1god0_1",
	spin: "_spin_1god0_1",
	"skeleton-pulse": "_skeleton-pulse_1god0_1",
	opacityPulse: "_opacityPulse_1god0_1",
	popoverIn: "_popoverIn_1god0_1",
	fadeIn: "_fadeIn_1god0_1",
	collapsibleSlideDown: "_collapsibleSlideDown_1god0_1",
	collapsibleSlideUp: "_collapsibleSlideUp_1god0_1",
	collapsibleSlideDownBlurred: "_collapsibleSlideDownBlurred_1god0_1",
	collapsibleSlideUpBlurred: "_collapsibleSlideUpBlurred_1god0_1",
	blurSwapIn: "_blurSwapIn_1god0_1",
	blurSwapOut: "_blurSwapOut_1god0_1",
	pulse: "_pulse_1god0_1",
	pulseGlow: "_pulseGlow_1god0_1",
	pulseGlowDelayed: "_pulseGlowDelayed_1god0_1",
	fade: "_fade_1god0_1",
	fadeInUp: "_fadeInUp_1god0_1",
	fadeInDown: "_fadeInDown_1god0_1",
	fadeInLeft: "_fadeInLeft_1god0_1",
	fadeInRight: "_fadeInRight_1god0_1",
	fadeOut: "_fadeOut_1god0_1",
	fadeOutDown: "_fadeOutDown_1god0_1",
	fadeOutUp: "_fadeOutUp_1god0_1",
	fadeOutLeft: "_fadeOutLeft_1god0_1",
	fadeOutRight: "_fadeOutRight_1god0_1",
	ping: "_ping_1god0_1",
	blinkBackground: "_blinkBackground_1god0_1",
	typingBlink: "_typingBlink_1god0_1"
} }]]);
// src/features/agents/components/AgentPanel.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler();
var _hoisted_1$2 = ["aria-labelledby"];
var AgentPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentPanel",
	props: {
		header: {},
		description: { default: void 0 },
		headerVisibility: { default: "visible" },
		containerClass: {}
	},
	setup(__props) {
		const props = __props;
		const headerId = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: normalizeClass([_ctx.$style.panelContainer, props.containerClass]),
				"aria-labelledby": unref(headerId)
			}, [_ctx.$slots.header ? renderSlot(_ctx.$slots, "header", {
				key: 0,
				headerId: unref(headerId)
			}) : (openBlock(), createBlock(AgentPanelHeader_default, {
				key: 1,
				"header-id": unref(headerId),
				title: props.header,
				"header-visibility": props.headerVisibility,
				description: props.description
			}, createSlots({ _: 2 }, [_ctx.$slots["header-actions"] ? {
				name: "actions",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "header-actions")]),
				key: "0"
			} : void 0]), 1032, [
				"header-id",
				"title",
				"header-visibility",
				"description"
			])), renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$2);
		};
	}
}), [["__cssModules", { "$style": { panelContainer: "_panelContainer_1gukj_1" } }]]);
/** One translated sentence, so a locale owns its wording and order. */
function chipRestrictionText(restriction) {
	return restriction.message ?? describeAgentToolRestriction(restriction.typeLabel, { scope: restriction.scope });
}
function toUngroupedToolRow(row) {
	const item = {
		index: row.index,
		enabled: row.enabled,
		label: row.label,
		nodeType: row.nodeType,
		openTarget: row.openTarget,
		invalid: row.invalid,
		invalidReasons: row.invalidReasons,
		restriction: row.restriction
	};
	return {
		index: row.index,
		enabled: row.enabled,
		label: row.label,
		typeLabel: row.typeLabel,
		nodeType: row.nodeType,
		fallbackIcon: row.fallbackIcon,
		invalid: row.invalid,
		invalidReasons: row.invalidReasons,
		warning: row.warning,
		warningReasons: row.warningReasons,
		restriction: row.restriction,
		isGrouped: false,
		tool: item
	};
}
function toGroupedToolRow(group) {
	const [first] = group;
	return {
		index: first.index,
		enabled: group.some((row) => row.enabled),
		label: `${group.length} ${first.typeLabel}`,
		typeLabel: first.typeLabel,
		nodeType: first.nodeType,
		fallbackIcon: first.fallbackIcon,
		invalid: group.some((row) => row.invalid),
		invalidReasons: [...new Set(group.flatMap((row) => row.invalidReasons))],
		warning: group.some((row) => row.warning),
		warningReasons: [...new Set(group.flatMap((row) => row.warningReasons))],
		restriction: first.restriction,
		isGrouped: true,
		tools: group.map((row) => ({
			index: row.index,
			enabled: row.enabled,
			label: row.label,
			nodeType: row.nodeType,
			openTarget: row.openTarget,
			invalid: row.invalid,
			invalidReasons: row.invalidReasons,
			restriction: row.restriction
		}))
	};
}
function buildToolRows(rows) {
	const groupedRows = [];
	const nodeGroups = /* @__PURE__ */ new Map();
	for (const row of rows) {
		/**
		* Only node tools with a resolved node type are eligible for grouping.
		* Workflow tools, custom tools, and unresolved node tools stay ungrouped
		* because this grouping logic relies on nodeType.name as the canonical key
		* and on the resolved node type for the grouped label/icon.
		*/
		if (row.toolType !== "node" || !row.nodeType) {
			groupedRows.push(toUngroupedToolRow(row));
			continue;
		}
		/**
		* Restricted state joins the key. A node type usually decides it for every tool of that
		* type, but a tool that embeds an inline agent is restricted by what it holds, so two
		* tools of one type can differ. Grouping them would dim a tool that is perfectly usable.
		*/
		const key = `${row.nodeType.name}|${row.restriction ? "restricted" : "allowed"}`;
		const group = nodeGroups.get(key);
		if (group) {
			group.push(row);
			continue;
		}
		nodeGroups.set(key, [row]);
	}
	for (const group of nodeGroups.values()) {
		if (group.length >= 2) {
			groupedRows.push(toGroupedToolRow(group));
			continue;
		}
		groupedRows.push(...group.map(toUngroupedToolRow));
	}
	return groupedRows.sort((left, right) => left.index - right.index);
}
// src/features/agents/components/AgentChipButton.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_shared_esm_bundler(), init_runtime_dom_esm_bundler();
var _hoisted_1$1 = ["disabled", "aria-description"];
var AgentChipButton_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChipButton",
	props: {
		icon: {},
		disabled: {
			type: Boolean,
			default: false
		},
		deactivated: {
			type: Boolean,
			default: false
		},
		variant: { default: "default" },
		active: {
			type: Boolean,
			default: false
		},
		invalid: {
			type: Boolean,
			default: false
		},
		invalidReasons: { default: () => [] },
		invalidIcon: { default: void 0 },
		warning: {
			type: Boolean,
			default: false
		},
		warningReasons: { default: () => [] },
		restriction: { default: null },
		clickable: {
			type: Boolean,
			default: true
		}
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const i18n = useI18n();
		const reasons = computed(() => props.invalid ? props.invalidReasons : props.warningReasons);
		const showAlertIcon = computed(() => !props.deactivated && !props.restriction && (props.invalid || props.warning));
		const restrictionText = computed(() => props.restriction ? chipRestrictionText(props.restriction) : "");
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("button", {
				type: "button",
				class: normalizeClass([
					_ctx.$style.chip,
					props.variant === "suggestion" ? _ctx.$style.suggestion : _ctx.$style.default,
					{
						[_ctx.$style.active]: props.active,
						[_ctx.$style.deactivated]: props.deactivated,
						[_ctx.$style.restricted]: !!props.restriction,
						[_ctx.$style.invalid]: props.invalid && !props.deactivated && !props.restriction,
						[_ctx.$style.warning]: props.warning && !props.invalid && !props.deactivated && !props.restriction,
						[_ctx.$style.nonClickable]: !props.clickable
					}
				]),
				disabled: props.disabled,
				"aria-description": props.deactivated ? unref(i18n).baseText("agents.builder.capabilities.deactivated") : void 0,
				onClick: _cache[1] || (_cache[1] = ($event) => emit("click", $event))
			}, [
				props.icon || _ctx.$slots.icon ? (openBlock(), createElementBlock("span", {
					key: 0,
					class: normalizeClass(_ctx.$style.iconWrapper)
				}, [renderSlot(_ctx.$slots, "icon", {}, () => [props.icon ? (openBlock(), createBlock(unref(N8nIcon_default), {
					key: 0,
					icon: props.icon,
					size: 16,
					class: normalizeClass([_ctx.$style.icon, { [_ctx.$style.suggestionIcon]: props.variant === "suggestion" }])
				}, null, 8, ["icon", "class"])) : createCommentVNode("", true)])], 2)) : createCommentVNode("", true),
				createVNode(unref(N8nText_default), {
					size: "small",
					color: "text-dark",
					class: normalizeClass(_ctx.$style.text)
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 8, ["class"]),
				props.restriction ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 1,
					placement: "top"
				}, {
					content: withCtx(() => [createTextVNode(toDisplayString(restrictionText.value), 1)]),
					default: withCtx(() => [createBaseVNode("span", {
						class: normalizeClass(_ctx.$style.lock),
						onClick: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(N8nIcon_default), {
						icon: "lock",
						size: "xsmall",
						class: normalizeClass(_ctx.$style.lockIcon),
						"data-test-id": "node-restricted-icon"
					}, null, 8, ["class"])], 2)]),
					_: 1
				})) : createCommentVNode("", true),
				showAlertIcon.value ? (openBlock(), createBlock(unref(N8nTooltip_default), {
					key: 2,
					disabled: reasons.value.length === 0,
					placement: "top"
				}, {
					content: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(reasons.value, (reason) => {
						return openBlock(), createElementBlock("div", { key: reason }, toDisplayString(reason), 1);
					}), 128))]),
					default: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: props.invalid && props.invalidIcon ? props.invalidIcon : "triangle-alert",
						size: 14,
						class: normalizeClass([_ctx.$style.alertIcon, {
							[_ctx.$style.warningIcon]: !props.invalid,
							[_ctx.$style.errorIcon]: props.invalid && props.invalidIcon
						}]),
						"data-testid": props.invalid ? "agent-chip-invalid-icon" : "agent-chip-warning-icon"
					}, null, 8, [
						"icon",
						"class",
						"data-testid"
					])]),
					_: 1
				}, 8, ["disabled"])) : createCommentVNode("", true)
			], 10, _hoisted_1$1);
		};
	}
}), [["__cssModules", { "$style": {
	chip: "_chip_pm567_3",
	"default": "_default_pm567_21",
	deactivated: "_deactivated_pm567_21",
	invalid: "_invalid_pm567_30",
	lock: "_lock_pm567_38",
	lockIcon: "_lockIcon_pm567_44",
	restricted: "_restricted_pm567_48",
	iconWrapper: "_iconWrapper_pm567_48",
	text: "_text_pm567_49",
	warning: "_warning_pm567_53",
	alertIcon: "_alertIcon_pm567_57",
	warningIcon: "_warningIcon_pm567_62",
	errorIcon: "_errorIcon_pm567_66",
	nonClickable: "_nonClickable_pm567_70",
	suggestion: "_suggestion_pm567_74",
	suggestionSlideIn: "_suggestionSlideIn_pm567_1",
	active: "_active_pm567_88",
	icon: "_icon_pm567_48",
	suggestionIcon: "_suggestionIcon_pm567_112"
} }]]);
// src/features/agents/components/AgentChipRow.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = ["inert"];
var _hoisted_2 = ["inert"];
var AgentChipRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "AgentChipRow",
	props: {
		label: {},
		itemCount: {},
		addLabel: {},
		addButtonTestId: { default: void 0 },
		disabled: {
			type: Boolean,
			default: false
		},
		showLabel: {
			type: Boolean,
			default: true
		},
		hideAdd: {
			type: Boolean,
			default: false
		}
	},
	emits: ["add"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(_ctx.$style.row) }, [props.showLabel && props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nText_default), {
				key: 0,
				bold: "",
				class: normalizeClass(_ctx.$style.label)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(props.label), 1)]),
				_: 1
			}, 8, ["class"])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(_ctx.$style.content) }, [createBaseVNode("div", { class: normalizeClass(_ctx.$style.chips) }, [createBaseVNode("div", {
				class: normalizeClass(_ctx.$style.existingChips),
				inert: props.disabled || void 0
			}, [renderSlot(_ctx.$slots, "default")], 10, _hoisted_1), props.hideAdd ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [], 64)) : props.itemCount > 0 ? (openBlock(), createBlock(unref(N8nTooltip_default), {
				key: 1,
				"as-child": "",
				content: props.addLabel,
				placement: "top"
			}, {
				default: withCtx(() => [createVNode(unref(N8nButton_default), {
					variant: "ghost",
					size: "medium",
					"icon-only": "",
					"aria-label": props.addLabel,
					disabled: props.disabled,
					"focusable-when-disabled": "",
					"data-testid": props.addButtonTestId,
					onClick: _cache[0] || (_cache[0] = ($event) => emit("add"))
				}, {
					icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
						icon: "plus",
						size: 16,
						color: "text-light"
					})]),
					_: 1
				}, 8, [
					"aria-label",
					"disabled",
					"data-testid"
				])]),
				_: 1
			}, 8, ["content"])) : (openBlock(), createBlock(unref(N8nButton_default), {
				key: 2,
				class: normalizeClass(_ctx.$style.emptyAddButton),
				variant: "ghost",
				size: "medium",
				disabled: props.disabled,
				"data-testid": props.addButtonTestId,
				onClick: _cache[1] || (_cache[1] = ($event) => emit("add"))
			}, {
				icon: withCtx(() => [createVNode(unref(N8nIcon_default), {
					icon: "plus",
					size: 16
				})]),
				default: withCtx(() => [createTextVNode(" " + toDisplayString(props.addLabel), 1)]),
				_: 1
			}, 8, [
				"class",
				"disabled",
				"data-testid"
			]))], 2), _ctx.$slots.extra ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(_ctx.$style.extra),
				inert: props.disabled || void 0
			}, [renderSlot(_ctx.$slots, "extra")], 10, _hoisted_2)) : createCommentVNode("", true)], 2)], 2);
		};
	}
}), [["__cssModules", { "$style": {
	row: "_row_2ua2a_1",
	label: "_label_2ua2a_7",
	content: "_content_2ua2a_15",
	chips: "_chips_2ua2a_22",
	existingChips: "_existingChips_2ua2a_30",
	emptyAddButton: "_emptyAddButton_2ua2a_34",
	extra: "_extra_2ua2a_45"
} }]]);
export { AgentPanel_default as a, chipRestrictionText as i, AgentChipButton_default as n, buildToolRows as r, AgentChipRow_default as t };

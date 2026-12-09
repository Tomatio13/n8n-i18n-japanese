import { Cu as useCssVar, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-BW7FdCp6.js";
import { t as Bar } from "./charts-B0NpogK9.js";
import { PI as useI18n } from "./app-SEEofTu-.js";
import { t as smartDecimal } from "./smart-decimal-CzbS6Nx5.js";
import { t as generateBarChartOptions } from "./chartjs.utils-Cp6S7H62.js";
import { t as GRANULARITY_DATE_FORMAT_MASK } from "./insights.constants-BtmMQ4Lt.js";
// ../../modules/insights/frontend/src/components/charts/InsightsChartFailed.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// ../../modules/insights/frontend/src/components/charts/InsightsChartFailed.vue
var InsightsChartFailed_default = /* @__PURE__ */ defineComponent({
	__name: "InsightsChartFailed",
	props: {
		data: {},
		type: {},
		granularity: {},
		startDate: {},
		endDate: {}
	},
	setup(__props) {
		const props = __props;
		const i18n = useI18n();
		const colorPrimary = useCssVar("--color--primary", document.body);
		const chartOptions = computed(() => generateBarChartOptions({ plugins: { tooltip: { callbacks: { label: (context) => {
			return `${context.dataset.label ?? ""} ${smartDecimal(context.parsed.y)}`;
		} } } } }));
		const chartData = computed(() => {
			const labels = [];
			const data = [];
			for (const entry of props.data) {
				labels.push(GRANULARITY_DATE_FORMAT_MASK[props.granularity](entry.date));
				data.push(entry.values.failed);
			}
			return {
				labels,
				datasets: [{
					label: i18n.baseText("insights.chart.failed"),
					data,
					backgroundColor: colorPrimary.value
				}]
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Bar), {
				"data-test-id": "insights-chart-failed",
				data: chartData.value,
				options: chartOptions.value
			}, null, 8, ["data", "options"]);
		};
	}
});
export { InsightsChartFailed_default as default };

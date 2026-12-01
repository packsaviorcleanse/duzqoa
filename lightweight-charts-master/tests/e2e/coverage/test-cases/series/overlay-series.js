// free signals: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

let chart;
let overlaySeries;

function beforeInteractions(container) {
	chart = LightweightCharts.createChart(container);

	const mainSeries = chart.addSeries(LightweightCharts.LineSeries);

	mainSeries.setData(generateLineData());

	overlaySeries = chart.addSeries(LightweightCharts.AreaSeries, {
		priceScaleId: 'overlay-id',
		priceFormat: {
			type: 'volume',
		},
		lastPriceAnimation: LightweightCharts.LastPriceAnimationMode.Continuous,
	});
	overlaySeries.setData(generateLineData());

	chart.priceScale('overlay-id').width();

	return Promise.resolve();
}

function afterInteractions() {
	chart.removeSeries(overlaySeries);
	return Promise.resolve();
}

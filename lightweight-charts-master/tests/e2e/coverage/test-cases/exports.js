// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

function beforeInteractions() {
	console.log(LightweightCharts.TrackingModeExitMode);
	console.log(LightweightCharts.MismatchDirection);
	console.log(LightweightCharts.PriceLineSource);
	console.log(LightweightCharts.TickMarkType);
	console.log(LightweightCharts.version());
	return Promise.resolve();
}

function afterInteractions() {
	return Promise.resolve();
}

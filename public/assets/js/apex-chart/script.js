










// Time Series
document.addEventListener("DOMContentLoaded", function () {
	// LineChart
	"use strict";
	const TimeSeries = document.querySelector("#d2c_TimeSeries") ?? "";

	if (TimeSeries == "") {
		return false;
	} else {
		var seriesData = [
			{
				name: "Series 1",
				data: [
					[1577836800000, 55],
					[1577923200000, 62],
					[1578009600000, 55],
					[1578096000000, 61],
					[1578182400000, 58],
					[1578268800000, 63],
					[1578355200000, 65],
					[1578441600000, 68],
					[1578528000000, 70],
					[1578614400000, 72],
					// Add more data points as needed
					[1578700800000, 75],
					[1578787200000, 77],
					[1578873600000, 80],
				],
			},
		];

		// Define chart options
		var options = {
			chart: {
				type: "line",
				height: 400,
				toolbar: {
					show: false,
				},
				fontFamily: 'Open Sans',
                foreColor: '#B1A8B9'
			},
			colors: ["#774AA4"],
			dataLabels: {
				show: false,
			},
			xaxis: {
				type: "datetime",
				labels: {
					formatter: function (value) {
						// You can customize the x-axis labels here
						var date = new Date(value);
						return date.toDateString(); // Custom date formatting
					},
					style: {
						fontSize: '14px',
						fontWeight: 600,
						colors:'#B1A8B9',
					},
				},
			},
			yaxis: {
				labels: {
					formatter: function (value) {
						// You can customize the y-axis labels here
						return value + " units"; // Custom formatting for the y-axis labels
					},
					style: {
						fontSize: '14px',
						fontWeight: 600,
						colors:'#B1A8B9',
					},
				},
				title: {
					text: "Custom Y-Axis Label",
				},
			},
			series: seriesData,
		};

		// Create the chart
		var chart = new ApexCharts(TimeSeries, options);

		// Render the chart
		chart.render();
	}
});

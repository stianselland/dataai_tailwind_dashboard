// sales trend charts
document.addEventListener("DOMContentLoaded", function () {
    // Line Chart
    "use strict";
    const lineChart = document.querySelector("#d2c_lineChart") ?? "";

    if (lineChart == "") {
        return false;
    } else {
        var dataValues = [10, 41, 35, 51, 49, 62, 69, 91, 148];
        var annotations = [];

        for (var i = 0; i < dataValues.length; i++) {
            var annotation = {
                x: "Jun " + (i + 1),
                y: dataValues[i],
                marker: {
                    size: 6,
                    fillColor: "#FFFFFF",
                    strokeWidth: 2,
                    strokeColor: "#34AF3E",
                },
                label: {
                    text: dataValues[i] + "M",
                    borderColor: "#E4DBED",
                    style: {
                        color: "#774AA4",
                    },
                    strokeColor: "rgba(56, 56, 56, 0.00)",
                },
                yaxis: {
                    labels: {
                        style: {
                            fontSize: '14px',
                            fontWeight: 600,
                            colors:'#B1A8B9',
                        },
                    },
                },
                xaxis: {
                    labels: {
                        style: {
                            fontSize: '14px',
                            fontWeight: 600,
                            colors:'#B1A8B9',
                        },
                    },
                },
                grid: {
                    show: true,
                    borderColor: "#E4DBED",
                    xaxis: {
                        lines: {
                            show: true,
                        },
                    },
                    yaxis: {
                        lines: {
                            show: false,
                        },
                    },
                },
            };

            annotations.push(annotation);
        }

        var options = {
            series: [
                {
                    name: "Desktops",
                    data: dataValues,
                },
            ],
            chart: {
                type: "line",
                toolbar: {
                    show: false,
                },
                height: 350,
                fontFamily: 'Open Sans',
                foreColor: '#B1A8B9'
            },
            colors: ["#774AA4"],
            dataLabels: {
                enabled: false,
            },
            markers: {
                size: 5,
            },
            stroke: {
                width: 2,
                curve: "smooth",
            },
            grid: {
                show: true,
                borderColor: "#E4DBED",
                xaxis: {
                    lines: {
                        show: false,
                    },
                },
                yaxis: {
                    lines: {
                        show: true,
                    },
                },
            },
            yaxis: {
                labels: {
                    formatter: function (y) {
                        return y.toFixed(0) + "M";
                    },
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                },
            },
            xaxis: {
                categories: [
                    "Jun 1",
                    "Jun 2",
                    "Jun 3",
                    "Jun 4",
                    "Jun 5",
                    "Jun 6",
                    "Jun 7",
                    "Jun 8",
                    "Jun 9",
                ],
                labels:{
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                }
            },
            annotations: {
                points: annotations,
            },
        };

        var chart = new ApexCharts(lineChart, options);
        chart.render();
    }
});

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    function createRadialBarChart(id, series,colors,bgColors, label) {
        const RadialBar = document.querySelector(id);

        if (RadialBar == null) {
            return;
        }

        var options = {
            series: [series],
            chart: {
                height: 300,
                type: 'radialBar',
                fontFamily: 'Open Sans',
            },
            plotOptions: {
                radialBar: {
                    startAngle: -145,
                    endAngle: 145,
                    dataLabels: {
                        name: {
                            fontSize: '21px',
                            fontWeight:700,
                            offsetY: 10
                        },
                        value: {
                            show: false,
                        }
                    },
                    track: {
                        background: [bgColors],
                    },
                }
            },
            colors:[colors],
            fill: {
                opacity:1
            },
            labels: [label],
        };

        var chart = new ApexCharts(RadialBar, options);
        chart.render();
    }
    createRadialBarChart("#d2c_ratio_chart", 75,'#774AA4','#E4DBED', '75%');
});

// revenue and profit chart
document.addEventListener("DOMContentLoaded", function () {
    // Bar Group
    ("use strict");
    const BarGroup = document.querySelector("#d2c_BarGroup") ?? "";

    if (BarGroup == "") {
        return false;
    } else {
        var options = {
            series: [
                {
                    name: "Revenue",
                    data: [82, 71, 63, 90],
                },
                {
                    name: "Profit",
                    data: [33, 21, 13, 30],
                },
            ],
            chart: {
                type: "bar",
                height: 250,
                toolbar: {
                    show: false,
                },
                fontFamily: 'Open Sans',
                foreColor: '#B1A8B9'
            },
            colors: ["#774AA4", "#C9C7CB"],
            plotOptions: {
                bar: {
                    horizontal: false,
                    dataLabels: {
                        position: "top",
                    },
                    borderRadius: 3,
                },
            },
            dataLabels: {
                enabled: true,
                offsetX: 0,
                offsetY: -25,
                style: {
                    fontSize: "14px",
                    colors: ["#B1A8B9"],
                },
                formatter: function (value) {
                    return value + "M";
                },
            },
            stroke: {
                show: true,
                width: 2,
                colors: ["#fff"],
            },
            tooltip: {
                shared: true,
                intersect: false,
            },
            grid: {
                show: false,
            },
            yaxis: {
                labels: {
                    show: false,
                },
            },
            xaxis: {
                categories: ["Feb", "Mar", "Apr", "May"],
                labels:{
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                }
            },
            legend: {
                position: "top",
                markers: {
                    radius: 12,
                },
                fontSize: '13px',
                fontFamily: 'Open Sans',
                fontWeight: 600,
                labels: {
                    colors: '#7B7B7B',
                },
            },
            fill: {
                type: "solid",
                colors: ["#774AA4", "#E4DBED"],
                opacity: 1,
            },
        };

        var chart = new ApexCharts(BarGroup, options);
        chart.render();
    }
});

// break down chart
document.addEventListener("DOMContentLoaded", function () {
    // DonutChart
    ("use strict");
    const Donut = document.querySelector("#d2c_DonutChart") ?? "";

    if (Donut == "") {
        return false;
    } else {
        var options = {
            series: [33, 67],
            chart: {
                type: "donut",
                height: 250,
                fontFamily: 'Open Sans',
                foreColor: '#B1A8B9'
            },
            colors: ["#37234B", "#774AA4"],
            stroke: {
                width: 0,
            },
            dataLabels: {
                enabled: true,
                dropShadow: {
                    enabled: false,
                },
                background: {
                    enabled: false,
                },
                style: {
                    fontSize: '12px',
                    fontFamily: 'Open Sans',
                    fontWeight: 600,
                },
            },
            labels: ["Marketing - $85,258", "Sales - $27,637"],
            legend: {
                show: true,
                position: "right",
                horizontalAlign: "right",
                offsetX: -30,
                offsetY: 80,
                fontSize: '13px',
                fontFamily: 'Open Sans',
                fontWeight: 600,
                labels: {
                    colors: '#7B7B7B',
                },
                itemMargin: {
                    vertical: 8
                },
            },
            grid: {
                show: true,
                borderColor: "#E4DBED",
                xaxis: {
                    lines: {
                        show: true,
                    },
                },
                yaxis: {
                    lines: {
                        show: false,
                    },
                },
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            type: "donut",
                            height: 350,
                            fontFamily: 'Open Sans',
                            foreColor: '#B1A8B9'
                        },
                        legend: {
                            position: "bottom",
                            horizontalAlign: "center",
                            offsetY: 0,
                        },
                    },
                },
            ],
        };

        var chart = new ApexCharts(Donut, options);
        chart.render();
    }
});

// average chart
document.addEventListener("DOMContentLoaded", function () {
    // BarChart
    ("use strict");
    const SaleBar = document.querySelector("#d2c_salesChart") ?? "";

    if (SaleBar == "") {
        return false;
    } else {
        var options = {
            series: [
                {
                    data: [95658, 175958, 55719, 140686, 199634],
                },
            ],
            chart: {
                type: "bar",
                toolbar: {
                    show: false,
                },
                height:330,
                fontFamily: 'Open Sans',
                foreColor: '#B1A8B9'
            },
            colors: ["#774AA4"],
            plotOptions: {
                bar: {
                    borderRadius: 4,
                    horizontal: true,
                    barHeight: '50%',
                },
            },
            dataLabels: {
                enabled: true,
                offsetX: 0,
                offsetY: 0,
                style: {
                    fontSize: "14px",
                    colors: ["#FFFFFF"],
                },
            },
            grid: {
                show: true,
                borderColor: "#E4DBED",
                xaxis: {
                    lines: {
                        show: true,
                    },
                },
                yaxis: {
                    lines: {
                        show: false,
                    },
                },
            },
            xaxis: {
                categories: [
                    "Apr 2023",
                    "May 2023",
                    "Jun 2023",
                    "Jul 2023",
                    "Aug 2023",
                ],
                labels: {
                    formatter: function (value) {
                        return "$" + value;
                    },
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                },
            },
            yaxis: {
                min: 0,
                max: 200000,
                labels:{
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                }
            },
            fill: {
                type: "solid",
                colors: ["#774AA4"],
                opacity: 1,
            },
        };

        var chart = new ApexCharts(SaleBar, options);
        chart.render();
    }
});

// achievement chart
(() =>{
    ("use strict");
    const Chart = document.querySelector('#d2c_StepLineChart') ?? '';

	if (Chart == "") {
		return false;
	} else {

		var options = {
			series: [
				{
					name: "Target",
					data: [24, 15, 48, 48, 40, 40, 44, 35, 60, 54, 70 ,70],
				},
				{
					name: "Achievements",
					data: [34, 44, 44, 21, 12, 33, 28, 23, 26, 46, 40 ,40],
				},
			],
            
			chart: {
				type: "line",
				height: 350,
				toolbar: {
					show: false,
				},
                fontFamily: 'Open Sans',
                foreColor: '#B1A8B9',
			},
			colors: ["#774AA4", "#C9C7CB"],
            stroke: {
                curve: "stepline",
                width: 3,
            },
            dataLabels: {
                enabled: false,
            },
            fill: {
                opacity: 1
            },
            grid: {
                show: true,
                borderColor: 'rgba(56, 56, 56, 0.06)',
                xaxis: {
                    lines: {
                        show: false
                    }
                },
                yaxis: {
                    lines: {
                        show: true
                    }
                },
            },
			yaxis: {
				labels: {
					formatter: function (y) {
						return y.toFixed(0) + "M";
					},
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
				},
			},
			xaxis: {
				categories: ['Jan','Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                labels: {
                    style: {
                        fontSize: '14px',
                        fontWeight: 600,
                        colors:'#B1A8B9',
                    },
                },
			},
			markers: {
				hover: {
					sizeOffset: 4,
				},
			},
			legend: {
				position: "top",
                fontSize: '13px',
                fontFamily: 'Open Sans',
                fontWeight: 600,
                labels: {
                    colors: '#7B7B7B',
                },
			},
		};
		var chart = new ApexCharts(Chart, options);
		chart.render();
	}
})();
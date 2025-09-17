
// Initialize Charts
function initCharts() {
  // Prediction Chart
  const predictionCtx = document
    .getElementById("predictionChart")
    .getContext("2d");
  const predictionChart = new Chart(predictionCtx, {
    type: "line",
    data: {
      labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
      datasets: [
        {
          label: "Historical Data",
          data: Array.from({ length: 20 }, () => Math.random() * 10 + 170),
          borderColor: "rgba(100, 255, 218, 1)",
          backgroundColor: "rgba(100, 255, 218, 0.1)",
          borderWidth: 2,
          tension: 0.3,
          fill: true,
        },
        {
          label: "Prediction",
          data: Array.from({ length: 30 }, (_, i) =>
            i < 20 ? null : Math.random() * 10 + 175
          ),
          borderColor: "rgba(255, 99, 132, 1)",
          backgroundColor: "rgba(255, 99, 132, 0.1)",
          borderWidth: 2,
          borderDash: [5, 5],
          tension: 0.3,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#e6f1ff",
          },
        },
      },
      scales: {
        y: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
        x: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
      },
    },
  });

  // Anomaly Chart
  const anomalyCtx = document.getElementById("anomalyChart").getContext("2d");
  const anomalyChart = new Chart(anomalyCtx, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Normal Points",
          data: Array.from({ length: 100 }, () => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
          })),
          backgroundColor: "rgba(100, 255, 218, 0.7)",
          pointRadius: 5,
        },
        {
          label: "Anomalies",
          data: [
            { x: 15, y: 85 },
            { x: 85, y: 15 },
            { x: 90, y: 90 },
            { x: 10, y: 10 },
            { x: 95, y: 50 },
          ],
          backgroundColor: "rgba(255, 99, 132, 0.7)",
          pointRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#e6f1ff",
          },
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `Anomaly Score: ${(Math.random() * 0.5 + 0.5).toFixed(2)}`;
            },
          },
        },
      },
      scales: {
        y: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
        x: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
      },
    },
  });

  // Volume Chart
  const volumeCtx = document.getElementById("volumeChart").getContext("2d");
  const volumeChart = new Chart(volumeCtx, {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Volume (Millions)",
          data: [65, 59, 80, 81, 56, 55, 40],
          backgroundColor: "rgba(100, 255, 218, 0.5)",
          borderColor: "rgba(100, 255, 218, 1)",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#e6f1ff",
          },
        },
      },
      scales: {
        y: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
        x: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          ticks: {
            color: "#e6f1ff",
          },
        },
      },
    },
  });

  // Performance Chart
  const performanceCtx = document
    .getElementById("performanceChart")
    .getContext("2d");
  const performanceChart = new Chart(performanceCtx, {
    type: "radar",
    data: {
      labels: [
        "Accuracy",
        "Precision",
        "Recall",
        "F1 Score",
        "Speed",
        "Robustness",
      ],
      datasets: [
        {
          label: "LSTM Model",
          data: [0.92, 0.89, 0.94, 0.91, 0.85, 0.88],
          backgroundColor: "rgba(100, 255, 218, 0.2)",
          borderColor: "rgba(100, 255, 218, 1)",
          pointBackgroundColor: "rgba(100, 255, 218, 1)",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "rgba(100, 255, 218, 1)",
        },
        {
          label: "ARIMA Model",
          data: [0.85, 0.82, 0.87, 0.84, 0.92, 0.79],
          backgroundColor: "rgba(255, 99, 132, 0.2)",
          borderColor: "rgba(255, 99, 132, 1)",
          pointBackgroundColor: "rgba(255, 99, 132, 1)",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "rgba(255, 99, 132, 1)",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#e6f1ff",
          },
        },
      },
      scales: {
        r: {
          grid: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          angleLines: {
            color: "rgba(100, 255, 218, 0.1)",
          },
          pointLabels: {
            color: "#e6f1ff",
          },
          ticks: {
            backdropColor: "transparent",
            color: "#e6f1ff",
          },
        },
      },
    },
  });

  document.getElementById("predictBtn").addEventListener("click", function () {
    const company = document.getElementById("companySelect").value;
    const timeframe = parseInt(document.getElementById("horizonSelect").value);
    const algorithm = document.getElementById("algorithmSelect").value;

    // Generate new prediction data
    const historicalData = Array.from(
      { length: 20 },
      () => Math.random() * 10 + 170
    );
    const predictionData = Array.from(
      { length: timeframe },
      () => Math.random() * 15 + 175
    );

    // Update chart
    predictionChart.data.datasets[0].data = historicalData;
    predictionChart.data.datasets[1].data = [
      ...Array(20).fill(null),
      ...predictionData,
    ];
    predictionChart.update();

    // Show notification
    alert(
      `Generated ${timeframe}-day prediction for ${company} using ${algorithm} algorithm`
    );
  });
}

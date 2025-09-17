// Prediction functionality
function setupPrediction(chart) {
  // Prediction Button Event
  document.getElementById("predictBtn").addEventListener("click", function () {
    const company = document.getElementById("companySelect").value;
    const algorithm = document.getElementById("algorithmSelect").value;
    const horizon = parseInt(document.getElementById("horizonSelect").value);

    // Simulate prediction
    simulatePrediction(company, algorithm, horizon, chart);
  });
}

function simulatePrediction(company, algorithm, horizon, chart) {
  // Generate some sample data
  const historicalData = [150, 155, 160, 158, 165, 170, 175, 172, 180, 178];
  const historicalLabels = [
    "Day 1",
    "Day 2",
    "Day 3",
    "Day 4",
    "Day 5",
    "Day 6",
    "Day 7",
    "Day 8",
    "Day 9",
    "Day 10",
  ];

  // Generate prediction data based on algorithm
  let predictionData = [];
  let predictionLabels = [];

  // Last historical value
  const lastValue = historicalData[historicalData.length - 1];

  // Different prediction patterns based on algorithm
  switch (algorithm) {
    case "arima":
      // ARIMA-like prediction (more stable)
      for (let i = 1; i <= horizon; i++) {
        predictionData.push(lastValue + i * 1.5 + (Math.random() * 2 - 1));
        predictionLabels.push(`Day ${historicalData.length + i}`);
      }
      break;
    case "lstm":
      // LSTM-like prediction (more volatile)
      for (let i = 1; i <= horizon; i++) {
        predictionData.push(lastValue + i * 2 + (Math.random() * 4 - 2));
        predictionLabels.push(`Day ${historicalData.length + i}`);
      }
      break;
    case "prophet":
      // Prophet-like prediction (smooth)
      for (let i = 1; i <= horizon; i++) {
        predictionData.push(lastValue + i * 1.2 + (Math.random() * 1 - 0.5));
        predictionLabels.push(`Day ${historicalData.length + i}`);
      }
      break;
    case "ensemble":
      // Ensemble-like prediction (balanced)
      for (let i = 1; i <= horizon; i++) {
        predictionData.push(lastValue + i * 1.7 + (Math.random() * 1.5 - 0.75));
        predictionLabels.push(`Day ${historicalData.length + i}`);
      }
      break;
  }

  // Update chart
  chart.data.labels = [...historicalLabels, ...predictionLabels];
  chart.data.datasets[0].data = historicalData;
  chart.data.datasets[1].data = [
    ...Array(historicalData.length).fill(null),
    ...predictionData,
  ];

  // Update title
  chart.options.plugins.title.text = `${company.toUpperCase()} Price Prediction using ${algorithm.toUpperCase()}`;

  chart.update();
}

// Initialize prediction when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Wait for charts to be initialized
  setTimeout(() => {
    if (charts.predictionChart) {
      setupPrediction(charts.predictionChart);
    }
  }, 100);
});

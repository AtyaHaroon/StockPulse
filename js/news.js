      // Initialize charts when the page loads
      document.addEventListener("DOMContentLoaded", function () {
        // Market Chart
        const marketCtx = document.getElementById("marketChart").getContext("2d");
        const marketChart = new Chart(marketCtx, {
          type: "line",
          data: {
            labels: ["9:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"],
            datasets: [
              {
                label: "S&P 500",
                data: [4532, 4538, 4545, 4552, 4558, 4562, 4568, 4572, 4578, 4582, 4588, 4590, 4592, 4594],
                borderColor: "rgba(100, 255, 218, 1)",
                backgroundColor: "rgba(100, 255, 218, 0.1)",
                borderWidth: 2,
                tension: 0.3,
                fill: true,
              },
              {
                label: "NASDAQ",
                data: [14100, 14120, 14150, 14180, 14200, 14220, 14250, 14280, 14300, 14320, 14340, 14360, 14380, 14305],
                borderColor: "rgba(76, 175, 80, 1)",
                backgroundColor: "rgba(76, 175, 80, 0.1)",
                borderWidth: 2,
                tension: 0.3,
                fill: true,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: {
                  color: "#e6f1ff",
                },
              },
              title: {
                display: true,
                text: "Intraday Market Performance",
                color: "#e6f1ff",
                font: {
                  size: 16,
                },
              },
            },
            scales: {
              x: {
                grid: {
                  color: "rgba(100, 255, 218, 0.1)",
                },
                ticks: {
                  color: "#a8b2d1",
                },
              },
              y: {
                grid: {
                  color: "rgba(100, 255, 218, 0.1)",
                },
                ticks: {
                  color: "#a8b2d1",
                },
              },
            },
          },
        });

        // Sector Performance Chart
        const sectorCtx = document.getElementById("sectorChart").getContext("2d");
        const sectorChart = new Chart(sectorCtx, {
          type: "bar",
          data: {
            labels: ["Technology", "Energy", "Financials", "Healthcare", "Consumer", "Industrials"],
            datasets: [
              {
                label: "Today's Performance (%)",
                data: [2.8, 2.1, 0.7, 1.2, 1.5, 1.0],
                backgroundColor: [
                  "rgba(100, 255, 218, 0.7)",
                  "rgba(76, 175, 80, 0.7)",
                  "rgba(244, 67, 54, 0.7)",
                  "rgba(33, 150, 243, 0.7)",
                  "rgba(255, 193, 7, 0.7)",
                  "rgba(156, 39, 176, 0.7)",
                ],
                borderColor: [
                  "rgba(100, 255, 218, 1)",
                  "rgba(76, 175, 80, 1)",
                  "rgba(244, 67, 54, 1)",
                  "rgba(33, 150, 243, 1)",
                  "rgba(255, 193, 7, 1)",
                  "rgba(156, 39, 176, 1)",
                ],
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              title: {
                display: true,
                text: "Sector Performance Today",
                color: "#e6f1ff",
                font: {
                  size: 16,
                },
              },
            },
            scales: {
              x: {
                grid: {
                  color: "rgba(100, 255, 218, 0.1)",
                },
                ticks: {
                  color: "#a8b2d1",
                },
              },
              y: {
                grid: {
                  color: "rgba(100, 255, 218, 0.1)",
                },
                ticks: {
                  color: "#a8b2d1",
                },
              },
            },
          },
        });

        // Initialize Three.js background
        initThreeBackground();
      });

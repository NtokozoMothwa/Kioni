import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ScanChart({ scanName }) {
  const [dataPoints, setDataPoints] = useState([]);

  // Simulate real-time scan data
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints(prev => [
        ...prev.slice(-9),
        Math.floor(Math.random() * 100) // risk score
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const data = {
    labels: dataPoints.map((_, idx) => idx + 1),
    datasets: [
      {
        label: scanName || "Scan Risk Score",
        data: dataPoints,
        fill: true,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.3)",
        tension: 0.4,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "white" } },
      title: { display: true, text: scanName || "Scan Risk Chart", color: "white" }
    },
    scales: {
      x: { ticks: { color: "white" } },
      y: { ticks: { color: "white" }, min: 0, max: 100 }
    }
  };

  return <Line data={data} options={options} />;
}

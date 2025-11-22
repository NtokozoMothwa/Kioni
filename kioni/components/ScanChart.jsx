import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ScanChart({ scan, scanName }) {
  const [dataPoints, setDataPoints] = useState([]);

  useEffect(() => {
    if (scan && scan.riskScore !== undefined) {
      // Use actual scan data
      setDataPoints([scan.riskScore]);
    } else {
      // Fallback: Simulate real-time scan data for demo
      const initialData = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100));
      setDataPoints(initialData);

      const interval = setInterval(() => {
        setDataPoints(prev => [
          ...prev.slice(-9),
          Math.floor(Math.random() * 100)
        ]);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [scan]);

  const chartTitle = scan?.title || scanName || "Scan Risk Score";

  const data = {
    labels: dataPoints.map((_, idx) => idx + 1),
    datasets: [
      {
        label: chartTitle,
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
    maintainAspectRatio: true,
    plugins: {
      legend: { labels: { color: "white" } },
      title: { display: true, text: chartTitle, color: "white", font: { size: 14 } }
    },
    scales: {
      x: { ticks: { color: "white" } },
      y: { ticks: { color: "white" }, min: 0, max: 100 }
    }
  };

  return <Line data={data} options={options} />;
}

// src/components/BarChart.jsx
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function BarChart({ data }) {
  const labels = data.map(item => item.day || item.label);
  const values = data.map(item => item.value);

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: "#4F8DF7",
        borderRadius: 6,
        barThickness: 28,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 🔥 MOST IMPORTANT
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => `${ctx.raw} L`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "#eee" },
        ticks: {
          stepSize: 1000,
        },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div className="chart-wrapper">
      <Bar data={chartData} options={options} />
    </div>
  );
}
